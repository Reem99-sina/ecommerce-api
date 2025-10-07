const Cart = require("./cart");
const CartItem = require("./cartItems");
const Product = require("./products");
const User = require("./user");
const Category = require("./categorys"); // ✅ add this
const Order = require("./order"); // ✅ add this
const OrderItem = require("./orderItems"); // ✅ add this

const models = { Cart, CartItem, Product, User, Category, Order, OrderItem };

// Register associations
Object.values(models)
  .filter((model) => typeof model.associate === "function")
  .forEach((model) => model.associate(models));

module.exports = models;
