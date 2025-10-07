const { DataTypes } = require("sequelize");
const sequelize = require("../connect/connectDb");

const Order = sequelize.define(
  "Order",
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
    totalPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
    paymentMethod: {
      type: DataTypes.STRING, // "card" | "cash_on_delivery"
      allowNull: false,
      defaultValue: "cash_on_delivery",
    },
    paymentStatus: {
      type: DataTypes.ENUM("pending", "paid", "failed"),
      defaultValue: "pending",
    },
    orderStatus: {
      type: DataTypes.ENUM(
        "pending",
        "processing",
        "shipped",
        "delivered",
        "cancelled"
      ),
      defaultValue: "pending",
    },
    shippingAddress: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "orders",
    timestamps: true,
  }
);

// 🔹 Associations
Order.associate = (models) => {
  Order.belongsTo(models.User, { foreignKey: "userId", as: "user" });
  Order.hasMany(models.OrderItem, { foreignKey: "orderId", as: "orderItems" });
};

// 🔹 Example method (optional): calculate total from order items
Order.prototype.calculateTotal = async function () {
  const OrderItem = require("./orderItem");
  const items = await OrderItem.findAll({ where: { orderId: this.id } });

  let total = 0;
  for (const item of items) {
    total += item.quantity * item.price;
  }

  this.totalPrice = total;
  await this.save();
  return this;
};

module.exports = Order;
