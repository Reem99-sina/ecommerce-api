const joi = require("joi");

module.exports.addCategoryValidation = {
  body: joi.object().required().keys({
    name: joi.string().required(),
    description: joi.string().required(),
  }),
};

module.exports.getByIdCategoryValidation = {
  params: joi.object().required().keys({
   id: joi.number().required(),
  }),
};
