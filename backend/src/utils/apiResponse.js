class ApiResponse {
  static success(res, { message = 'Success', data = {}, meta = null, statusCode = 200 }) {
    const body = { success: true, message, data };
    if (meta) body.meta = meta;
    return res.status(statusCode).json(body);
  }

  static error(res, { message = 'Something went wrong', errors = [], statusCode = 500 }) {
    return res.status(statusCode).json({ success: false, message, errors });
  }
}

module.exports = ApiResponse;
