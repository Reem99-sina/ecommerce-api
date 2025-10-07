const express = require("express");
const router = express.Router();
// const userController = require("../controllers/userController");
const validateOrder = require("./order.validation");
const {

  deleteCartItem,
  createOrder,
  startPayment,
  getordersByUserId,
  patchOrderStatus,
  deleteOrderItem,
} = require("./orderService");
const { validation } = require("../../Middleware/validation");
const { endPoint } = require("./order.endpoint");
const { auth } = require("../../Middleware/auth");

router.post(
  "/createorder",
  auth(endPoint.add),
  validation(validateOrder.createOrderValidation),
  createOrder
);

router.get("/orders", auth(endPoint.getById), getordersByUserId);
router.patch(
  "/orders/:id",
  auth(endPoint.updateCart),
  validation(validateOrder.patchOrderValidation),
  patchOrderStatus
);
router.delete("/orders/:id", auth(endPoint.deleteCart), deleteOrderItem);
router.post("/start", startPayment);

module.exports = router;
