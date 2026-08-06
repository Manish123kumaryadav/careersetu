const ApiResponse = require('../utils/apiResponse');

module.exports = (req, res) => {
  return ApiResponse.error(res, {
    message: `Route ${req.originalUrl} not found`,
    statusCode: 404,
  });
};
