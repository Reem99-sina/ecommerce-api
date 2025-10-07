const categorysModel = require("../../models/categorys");

module.exports.addCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || !description) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }
    // Sequelize create
    const newCategory = await categorysModel.create({
      name,
      description,
    });
    res.status(201).json({
      message: "Category added successfully",
      newCategory,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding category", error });
  }
};

module.exports.getAllCategories = async (req, res) => {
  try {
    const categories = await categorysModel.findAll();
    return res.json(categories);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    // check if category exists
    const category = await categorysModel.findByPk(id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    await category.destroy(); // delete from DB
    return res.json({ message: "Category deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.patchByIdCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await categorysModel.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    category.name = name || category.name;
    category.description = description || category.description;
    await category.save();
    return res.json({
      message: "Category updated successfully",
      category: category,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.getByIdCategory = async (req, res) => {
  try {
    const { id } = req.params;  
    const category = await categorysModel.findByPk(id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    return res.json(category);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
