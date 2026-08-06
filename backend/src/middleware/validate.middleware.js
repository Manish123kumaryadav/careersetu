const ApiResponse = require('../utils/apiResponse');

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    return ApiResponse.error(res, {
      message: 'Validation failed',
      statusCode: 422,
      errors: error.details.map((d) => ({ field: d.path.join('.'), message: d.message })),
    });
  }
  req.body = value;
  next();
};

module.exports = validate;
