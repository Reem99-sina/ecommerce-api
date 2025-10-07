const { DataTypes } = require("sequelize");
const sequelize = require("../connect/connectDb"); // your sequelize instance
const bcrypt = require("bcrypt");

const User = sequelize.define(
  "User",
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
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user",
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    confirmed: {
      // ✅ new property
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    code:{
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    codecheck: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    }
  },
  {
    tableName: "users",
    timestamps: false, // disable auto createdAt/updatedAt
    hooks: {
      beforeCreate: async (user) => {
        user.password = await bcrypt.hash(
          user.password,
          Number(process.env.saltsofround)
        );
      },
      beforeUpdate: async (user) => {
        if (user.changed("password")) {
          user.password = await bcrypt.hash(
            user.password,
            Number(process.env.saltsofround)
          );
        }
      },
    },
  }
);

module.exports = User;
