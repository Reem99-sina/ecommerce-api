const joi = require("joi");

module.exports.createOrderValidation = {
  body: joi.object().required().keys({
    paymentMethod: joi.string().required(),
    shippingAddress: joi.string().required(),
    phoneNumber: joi.string().required(),
    street: joi.string().required(),
    building: joi.string().required(),
    floor: joi.string().required(),
    apartment: joi.string().required(),
    city: joi.string().required(),
  }),
};

module.exports.patchOrderValidation = {
  params: joi.object().required().keys({
    id: joi.number().required(),
  }),
  body: joi
    .object()
    .required()
    .keys({
      status: joi
        .string()
        .valid("pending", "processing", "shipped", "delivered", "cancelled")
        .default("pending")
        .messages({
          "any.only":
            "Order status must be one of: pending, processing, shipped, delivered, or cancelled",
        }),
    }),
};
