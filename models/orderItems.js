const { DataTypes } = require("sequelize");
const sequelize = require("../connect/connectDb");

const OrderItem = sequelize.define(
  "OrderItem",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    tableName: "order_items",
    timestamps: true,
  }
);

// 🔹 Associations
OrderItem.associate = (models) => {
  OrderItem.belongsTo(models.Order, { foreignKey: "orderId", as: "order" });
  OrderItem.belongsTo(models.Product, { foreignKey: "productId", as: "product" });
};

module.exports = OrderItem;
