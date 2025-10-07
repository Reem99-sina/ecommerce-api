const { io } = require("../../app");
const Category = require("../../models/categorys");
const productsModel = require("../../models/products");
const { getIO } = require("../../socket");

module.exports.addProduct = async (req, res) => {
  try {
    const imageUrl = `${req.destination}/${req.file.filename}`;

    if (req.imagevalidtype || !imageUrl) {
      return res.status(400).json({ message: "in-valid image" });
    }
    const { name, description, price, stock, categoryId } = req.body;
    if (!name || !description || !price || !stock || !categoryId) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }
    // Sequelize create
    const category = await Category.findByPk(Number(categoryId));
    if (!category) {
      return res.status(404).json({
        error: "Category not found",
      });
    }
    const newProduct = await productsModel.create({
      name,
      description,
      price,
      stock,
      image: imageUrl,
      categoryId: category?.dataValues?.id,
    });
    getIO().emit("newProduct", {
      message: "🎉 New product added!",
      product: newProduct,
    });
    res.status(201).json({
      message: "Product added successfully",
      newProduct,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding product", error });
  }
};

module.exports.getAllProducts = async (req, res) => {
  try {
    const products = await productsModel.findAll({
      include: [
        {
          model: Category,
          attributes: ["id", "name"], // include category info
        },
      ],
    });

    return res.json(products);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.getByIdProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productsModel.findByPk(id, {
      include: [
        {
          model: Category,
          attributes: ["id", "name"],
        },
      ],
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.json(product);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.patchByIdProducts = async (req, res) => {
  try {
    const { name, price, description, category, stock } = req.body;
    const product = await productsModel.findByPk(req.params.id, {
      include: [
        {
          model: Category,
          attributes: ["id", "name"], // include category info
        },
      ],
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;
    product.categoryId = category || product.categoryId;
    product.stock = stock || product.stock;
    await product.save();
    return res.json({
      message: "Product updated successfully",
      product: product,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // check if product exists
    const product = await productsModel.findByPk(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.destroy(); // delete from DB
    return res.json({ message: "Product deleted successfully" });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};