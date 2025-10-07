const { DataTypes } = require("sequelize");
const sequelize = require("../connect/connectDb");

const Product = sequelize.define(
  "Product",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    image: {
      type: DataTypes.STRING, // store image URL or file path
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "products",
    modelName: "Product",
    timestamps: false,
  }
);

// 🔗 Relationship
Product.associate = (models) => {
  // علاقة مع الفئة
  // models.Category.hasMany(Product, { foreignKey: "categoryId" });
  Product.belongsTo(models.Category, { foreignKey: "categoryId" });

  // علاقة مع الكارت
  Product.belongsToMany(models.Cart, {
    through: models.CartItem,
    foreignKey: "productId",
    as: "carts",
  });

  Product.hasMany(models.CartItem, {
    foreignKey: "productId",
    as: "cartItems",
  });
  //  Product.hasMany(models.OrderItem, { foreignKey: "productId", as: "orderItems" });
  //  Product.hasMany(models.OrderItems, {
  //     foreignKey: "productId",
  //     as: "orderItems",
  //   });
};

module.exports = Product;
