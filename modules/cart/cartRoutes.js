const express = require("express");
const router = express.Router();
// const userController = require("../controllers/userController");
const validateCart = require("./cart.validation");
const {
  addToCart,
  getCartByUserId,
  patchCartByItemId,
  deleteCartItem,
} = require("./cartService");
const { validation } = require("../../Middleware/validation");
const { endPoint } = require("./cart.endpoint");
const { auth } = require("../../Middleware/auth");

router.post(
  "/addcart",
  auth(endPoint.addCart),
  validation(validateCart.addCartValidation),
  addToCart
);

router.get("/carts", auth(endPoint.getCartById), getCartByUserId);
router.patch("/carts/:itemId", auth(endPoint.updateCart), patchCartByItemId);
router.delete("/carts/:itemId", auth(endPoint.deleteCart), deleteCartItem);


module.exports = router;
