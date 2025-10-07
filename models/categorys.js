const { DataTypes } = require("sequelize");
const sequelize = require("../connect/connectDb");

const Category = sequelize.define(
  "Category",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "categories",
    timestamps: false,
  }
);

Category.associate = (models) => {
  Category.hasMany(models.Product, { foreignKey: "categoryId", as: "products" });
};

module.exports = Category;
