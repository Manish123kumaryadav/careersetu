const { verifyAccessToken } = require('../utils/token');
const ApiResponse = require('../utils/apiResponse');
const { User } = require('../models');

const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return ApiResponse.error(res, { message: 'Not authenticated', statusCode: 401 });
    }
    const token = header.split(' ')[1];
    const decoded = verifyAccessToken(token);

    const user = await User.findByPk(decoded.sub);
    if (!user || user.status === 'suspended') {
      return ApiResponse.error(res, { message: 'Not authenticated', statusCode: 401 });
    }

    req.user = { id: user.id, role: user.role, email: user.email };
    next();
  } catch (err) {
    return ApiResponse.error(res, { message: 'Invalid or expired token', statusCode: 401 });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return ApiResponse.error(res, { message: 'Forbidden: insufficient permissions', statusCode: 403 });
  }
  next();
};

module.exports = { protect, authorize };
