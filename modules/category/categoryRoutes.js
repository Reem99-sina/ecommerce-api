const express = require("express");
const router = express.Router();
// const userController = require("../controllers/userController");
const validateCategory = require("./category.validation");
const {
  addCategory,
  getAllCategories,
  deleteCategory,
  patchByIdCategory,
  getByIdCategory,
} = require("./categoryService");
const { validation } = require("../../Middleware/validation");
const { endPoint } = require("./category.endpoint");
const { auth } = require("../../Middleware/auth");

router.post(
  "/addcategory",
  auth(endPoint.addCategory),
  validation(validateCategory.addCategoryValidation),
  addCategory
);

router.get("/categories", getAllCategories);

router.get(
  "/categories/:id",
  validation(validateCategory.getByIdCategoryValidation),
  getByIdCategory
);

router.delete(
  "/categories/:id",
  auth(endPoint.update),
  validation(validateCategory.getByIdCategoryValidation),
  deleteCategory
);

router.patch(
  "/categories/:id",
  auth(endPoint.update),
  validation(validateCategory.getByIdCategoryValidation),
  patchByIdCategory
);

module.exports = router;
