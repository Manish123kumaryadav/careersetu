const bcrypt = require('bcrypt');
const { Op } = require('sequelize');
const { User, Profile, RefreshToken, EmailVerificationToken, PasswordResetToken, sequelize } = require('../models');
const AppError = require('../utils/AppError');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  generateOpaqueToken,
  hashToken,
} = require('../utils/token');
const { sendVerificationEmail, sendPasswordResetEmail } = require('./email.service');

const SALT_ROUNDS = 12;

async function register({ firstName, lastName, email, password, role }) {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw new AppError('Email is already registered', 409);

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);

  const result = await sequelize.transaction(async (t) => {
    const user = await User.create(
      { firstName, lastName, email, password: hashed, role: role || 'candidate' },
      { transaction: t }
    );
    await Profile.create({ user_id: user.id }, { transaction: t });

    const { raw, hash } = generateOpaqueToken();
    await EmailVerificationToken.create(
      {
        user_id: user.id,
        tokenHash: hash,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
      { transaction: t }
    );
    return { user, rawVerificationToken: raw };
  });

  await sendVerificationEmail(result.user.email, result.rawVerificationToken);

  return { id: result.user.id, email: result.user.email, role: result.user.role };
}

async function verifyEmail(rawToken) {
  const tokenHash = hashToken(rawToken);
  const record = await EmailVerificationToken.findOne({ where: { tokenHash, used: false } });
  if (!record || record.expiresAt < new Date()) {
    throw new AppError('Invalid or expired verification link', 400);
  }
  await sequelize.transaction(async (t) => {
    await User.update({ isEmailVerified: true }, { where: { id: record.user_id }, transaction: t });
    record.used = true;
    await record.save({ transaction: t });
  });
  return true;
}

async function issueTokens(user, meta = {}) {
  const accessToken = signAccessToken({ sub: user.id, role: user.role });
  const refreshToken = signRefreshToken({ sub: user.id });

  await RefreshToken.create({
    user_id: user.id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    userAgent: meta.userAgent || null,
    ip: meta.ip || null,
  });

  return { accessToken, refreshToken };
}

async function login({ email, password }, meta = {}) {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new AppError('Invalid email or password', 401);
  if (user.status === 'suspended') throw new AppError('Account suspended. Contact support.', 403);

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new AppError('Invalid email or password', 401);

  user.lastLoginAt = new Date();
  await user.save();

  const tokens = await issueTokens(user, meta);
  return {
    user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role, isEmailVerified: user.isEmailVerified },
    ...tokens,
  };
}

async function refresh(rawRefreshToken, meta = {}) {
  if (!rawRefreshToken) throw new AppError('Refresh token missing', 401);

  let decoded;
  try {
    decoded = verifyRefreshToken(rawRefreshToken);
  } catch {
    throw new AppError('Invalid or expired refresh token', 401);
  }

  const tokenHash = hashToken(rawRefreshToken);
  const record = await RefreshToken.findOne({ where: { user_id: decoded.sub, tokenHash, revoked: false } });
  if (!record || record.expiresAt < new Date()) {
    throw new AppError('Invalid or expired refresh token', 401);
  }

  // Rotation: revoke old, issue new
  record.revoked = true;
  await record.save();

  const user = await User.findByPk(decoded.sub);
  if (!user) throw new AppError('User not found', 401);

  const tokens = await issueTokens(user, meta);
  return tokens;
}

async function logout(rawRefreshToken) {
  if (!rawRefreshToken) return;
  const tokenHash = hashToken(rawRefreshToken);
  await RefreshToken.update({ revoked: true }, { where: { tokenHash } });
}

async function logoutAllDevices(user_id) {
  await RefreshToken.update({ revoked: true }, { where: { user_id, revoked: false } });
}

async function forgotPassword(email) {
  const user = await User.findOne({ where: { email } });
  // Always respond success even if not found (avoid user enumeration) — handled in controller
  if (!user) return;

  const { raw, hash } = generateOpaqueToken();
  await PasswordResetToken.create({
    user_id: user.id,
    tokenHash: hash,
    expiresAt: new Date(Date.now() + 60 * 60 * 1000),
  });
  await sendPasswordResetEmail(user.email, raw);
}

async function resetPassword({ token, password }) {
  const tokenHash = hashToken(token);
  const record = await PasswordResetToken.findOne({ where: { tokenHash, used: false } });
  if (!record || record.expiresAt < new Date()) {
    throw new AppError('Invalid or expired reset link', 400);
  }

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  await sequelize.transaction(async (t) => {
    await User.update({ password: hashed }, { where: { id: record.user_id }, transaction: t });
    record.used = true;
    await record.save({ transaction: t });
    await RefreshToken.update(
      { revoked: true },
      { where: { user_id: record.user_id }, transaction: t }
    );
  });
}

async function changePassword(user_id, { currentPassword, newPassword }) {
  const user = await User.findByPk(user_id);
  const match = await bcrypt.compare(currentPassword, user.password);
  if (!match) throw new AppError('Current password is incorrect', 400);

  user.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await user.save();
  await RefreshToken.update({ revoked: true }, { where: { user_id } });
}

module.exports = {
  register,
  verifyEmail,
  login,
  refresh,
  logout,
  logoutAllDevices,
  forgotPassword,
  resetPassword,
  changePassword,
};
