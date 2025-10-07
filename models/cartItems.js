// models/cartItem.js
const { DataTypes } = require("sequelize");
const sequelize = require("../connect/connectDb");

const CartItem = sequelize.define(
  "CartItem",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    quantity: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    cartId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "carts",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "products",
        key: "id",
      },
      onDelete: "CASCADE",
    },
  },
  {
    tableName: "cartItem",
    timestamps: true,
  }
);

// العلاقات
CartItem.associate = (models) => {
  CartItem.belongsTo(models.Cart, { foreignKey: "cartId", as: "cart" });

  CartItem.belongsTo(models.Product, {
    foreignKey: "productId",
    as: "product",
  });
};

module.exports = CartItem;
