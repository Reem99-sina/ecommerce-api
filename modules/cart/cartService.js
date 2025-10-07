// const Cart = require("../../models/cart");
// const CartItem = require("../../models/cartItems");
// const Product = require("../../models/products");
const { Cart, CartItem, Product } = require("../../models");

module.exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.dataValues.id; // جاي من الـJWT مثلاً

    const { productId, quantity } = req.body;

    // 1️⃣ تأكد إن المنتج موجود
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 2️⃣ هات الكارت بتاع اليوزر (أو اعمله لو مش موجود)
    let cart = await Cart.findOne({ where: { userId } });
    if (!cart) {
      cart = await Cart.create({ userId });
    }

    // 3️⃣ شوف هل المنتج موجود بالفعل في الكارت
    let cartItem = await CartItem.findOne({
      where: { cartId: cart.id, productId },
    });

    if (cartItem) {
      // لو موجود نزود الكمية
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      // لو مش موجود نضيفه
      await CartItem.create({
        cartId: cart.id,
        productId,
        quantity,
        price: product.price,
      });
    }

    // 4️⃣ احسب الـtotals من جديد
    await cart.calculateTotals();

    res.status(200).json({ message: "Product added to cart", cart });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding to cart", error });
  }
};

module.exports.getCartByUserId = async (req, res) => {
  try {
    const userId = req.user.id; // Assuming user ID is available in req.user
    const cart = await Cart.findOne({
      where: { userId },
      include: [
        {
          model: CartItem,
          as: "cartItems",
          include: [
            {
              model: Product,
              as: "product",
            },
          ],
        },
      ],
    });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    return res.json(cart);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.patchCartByItemId = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    const userId = req.user.id;
    const cartItem = await CartItem.findByPk(itemId);
    let cart = await Cart.findOne({ where: { userId } });
    if (!cart) {
      return res.status(404).json({ message: "Cart  not found" });
    }
    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }
    cartItem.quantity = quantity;
    await cartItem.save();
    await cart.calculateTotals();
    return res.json(cartItem);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};


module.exports.deleteCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const userId = req.user.id;
    const cartItem = await CartItem.findByPk(itemId);
    let cart = await Cart.findOne({ where: { userId } });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }
    await cartItem.destroy();
    await cart.calculateTotals();
    return res.json({ message: "Cart item deleted" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};