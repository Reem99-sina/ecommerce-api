const joi = require("joi");

module.exports.addProductValidation = {
  body: joi.object().required().keys({
    name: joi.string().required(),
    description: joi.string().required(),
    price: joi.number().required(),
    stock: joi.number().required(),
    categoryId: joi.number().required(),
  }),
};

module.exports.getByIdProductValidation = {
  params: joi.object().required().keys({
   id: joi.number().required(),
  }),
};
