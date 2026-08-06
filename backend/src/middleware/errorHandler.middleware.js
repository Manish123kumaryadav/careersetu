const ApiResponse = require('../utils/apiResponse');

// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'SequelizeUniqueConstraintError') {
    return ApiResponse.error(res, {
      message: 'Duplicate value',
      statusCode: 409,
      errors: err.errors?.map((e) => ({ field: e.path, message: e.message })) || [],
    });
  }

  if (err.isOperational) {
    return ApiResponse.error(res, {
      message: err.message,
      statusCode: err.statusCode || 400,
      errors: err.errors || [],
    });
  }

  return ApiResponse.error(res, {
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    statusCode: 500,
  });
};
