const joi = require("joi");

module.exports.addCartValidation = {
  body: joi.object().required().keys({
    quantity: joi.number().min(1).required(),
    productId: joi.number().required(),
  }),
};
