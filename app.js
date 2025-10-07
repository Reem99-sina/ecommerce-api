require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./connect/connectDb");
const UserRouter = require("./modules/users/userRoutes");
const { confirm } = require("./modules/users/user.service");
const { validation } = require("./Middleware/validation");
const validateUser = require("./modules/users/user.validation");
const ProductRouter = require("./modules/products/productRoutes");
const CategoryRouter = require("./modules/category/categoryRoutes");
const CartRouter = require("./modules/cart/cartRoutes");
const OrderRouter = require("./modules/order/orderRoutes");

const { init } = require("./socket");
// require("./uploads/single")
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors()); // ✅ fixed
app.use(express.urlencoded({ extended: true }));
app.use("/uploads/single",express.static("./uploads/single"))
app.use(
  "/api/v1/user",
  (req, res, next) => {
    next();
  },
  UserRouter
);

app.use(
  "/api/v1/product",
  (req, res, next) => {
    next();
  },
  ProductRouter
);
app.use(
  "/api/v1/category",
  (req, res, next) => {
    next();
  },
  CategoryRouter
);
app.use(
  "/api/v1/cart",
  (req, res, next) => {
    next();
  },
  CartRouter
);

app.use(
  "/api/v1/order",
  (req, res, next) => {
    next();
  },
  OrderRouter
);
app.get("/confirm/:token", validation(validateUser.confirmvalidation), confirm);

(async () => {
  try {
    await sequelize.authenticate();

    await sequelize.sync();

    const server = app.listen(port, () => {
      console.log(`server is running on port ${port}`);
    });
    init(server);
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
})();
