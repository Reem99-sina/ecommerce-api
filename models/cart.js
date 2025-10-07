const { DataTypes } = require("sequelize");
const sequelize = require("../connect/connectDb");
const CartItem = require("./cartItems");
const Product = require("./products");
const User = require("./user");

const Cart = sequelize.define(
  "Cart",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    subtotal: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    tax: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    discount: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    total: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
  },
  {
    tableName: "carts",
    timestamps: true,
  }
);

// 🔹 Associations
Cart.associate = (models) => {
  Cart.belongsTo(models.User, { foreignKey: "userId", as: "users" });
  Cart.hasMany(models.CartItem, { foreignKey: "cartId", as: "cartItems" });
  Cart.belongsToMany(models.Product, {
    through: models.CartItem,
    foreignKey: "cartId",
    as: "products",
  });
};

// 🔹 Method to recalculate totals
Cart.prototype.calculateTotals = async function () {
  console.log("Calculating totals for cart:", this);
  // const cartItems = await this.getCartItems({
  //   // Assumes hasMany association
  //   include: [
  //     {
  //       model: Product, // Explicit reference to the model
  //       as: "product", // Match the 'as' from CartItem.associate
  //     },
  //   ],
  // });
  const items = await CartItem.findAll({
    where: { cartId: this.id },
  });

  let subtotal = 0;
  // console.log(items, "items");
  for (const item of items) {
    subtotal += item.dataValues.quantity * item.dataValues.price;
  }

  this.subtotal = subtotal;
  this.tax = subtotal * 0.14;
  this.total = this.subtotal + this.tax - this.discount;

  await this.save();
  return this;
};

module.exports = Cart;
