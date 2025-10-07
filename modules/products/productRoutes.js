const express = require("express");
const router = express.Router();
// const userController = require("../controllers/userController");
const validateProduct = require("./product.validation");
const {
  addProduct,
  getAllProducts,
  getByIdProducts,
  patchByIdProducts,
  deleteProduct,
} = require("./product.service");
const { validation } = require("../../Middleware/validation");
const { endPoint } = require("./product.endpoint");

const { auth } = require("../../Middleware/auth");
const { myMulter, filetype } = require("../../services/multer");

router.post(
  "/addproduct",
  auth(endPoint.addProduct),
  myMulter("single", filetype.Image).single("image"),
  validation(validateProduct.addProductValidation),
  addProduct
);

router.get("/products", getAllProducts);
router.get(
  "/products/:id",
  validation(validateProduct.getByIdProductValidation),
  getByIdProducts
);

router.patch(
  "/products/:id",
  auth(endPoint.addProduct),
  validation(validateProduct.getByIdProductValidation),
  patchByIdProducts
);

router.delete(
  "/products/:id",
  auth(endPoint.addProduct),
  validation(validateProduct.getByIdProductValidation),
  deleteProduct
);

module.exports = router;
