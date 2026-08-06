const ApiResponse = require('../utils/apiResponse');
const authService = require('../services/auth.service');

const cookieOpts = () => ({
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === 'true',
  sameSite: process.env.COOKIE_SAME_SITE || 'lax',
  path: '/api/v1/auth',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

exports.register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    return ApiResponse.success(res, {
      message: 'Registration successful. Please check your email to verify your account.',
      data: { user },
      statusCode: 201,
    });
  } catch (err) {
    next(err);
  }
};

exports.verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.body;
    await authService.verifyEmail(token);
    return ApiResponse.success(res, { message: 'Email verified successfully' });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const meta = { userAgent: req.headers['user-agent'], ip: req.ip };
    const { user, accessToken, refreshToken } = await authService.login(req.body, meta);
    res.cookie('refreshToken', refreshToken, cookieOpts());
    return ApiResponse.success(res, {
      message: 'Login successful',
      data: { user, accessToken },
    });
  } catch (err) {
    next(err);
  }
};

exports.refresh = async (req, res, next) => {
  try {
    const meta = { userAgent: req.headers['user-agent'], ip: req.ip };
    const oldToken = req.cookies?.refreshToken;
    const { accessToken, refreshToken } = await authService.refresh(oldToken, meta);
    res.cookie('refreshToken', refreshToken, cookieOpts());
    return ApiResponse.success(res, { message: 'Token refreshed', data: { accessToken } });
  } catch (err) {
    next(err);
  }
};

exports.logout = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    await authService.logout(token);
    res.clearCookie('refreshToken', { path: '/api/v1/auth' });
    return ApiResponse.success(res, { message: 'Logged out' });
  } catch (err) {
    next(err);
  }
};

exports.logoutAll = async (req, res, next) => {
  try {
    await authService.logoutAllDevices(req.user.id);
    res.clearCookie('refreshToken', { path: '/api/v1/auth' });
    return ApiResponse.success(res, { message: 'Logged out from all devices' });
  } catch (err) {
    next(err);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    await authService.forgotPassword(req.body.email);
    return ApiResponse.success(res, {
      message: 'If that email exists, a reset link has been sent',
    });
  } catch (err) {
    next(err);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    await authService.resetPassword(req.body);
    return ApiResponse.success(res, { message: 'Password reset successful' });
  } catch (err) {
    next(err);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    await authService.changePassword(req.user.id, req.body);
    return ApiResponse.success(res, { message: 'Password changed successfully' });
  } catch (err) {
    next(err);
  }
};

exports.me = async (req, res) => {
  return ApiResponse.success(res, { message: 'Current user', data: { user: req.user } });
};
