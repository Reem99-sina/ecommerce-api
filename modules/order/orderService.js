// const Cart = require("../../models/cart");
// const CartItem = require("../../models/cartItems");
// const Product = require("../../models/products");
const { default: axios } = require("axios");
const { Cart, CartItem, Product, Order, OrderItem } = require("../../models");

module.exports.createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { shippingAddress, phoneNumber, paymentMethod } = req.body;

    // 1️⃣ Get user cart with products
    const cart = await Cart.findOne({
      where: { userId },
      include: [
        {
          model: CartItem,
          as: "cartItems",
          include: [{ model: Product, as: "product" }],
        },
      ],
    });

    if (!cart || cart.cartItems.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    // 2️⃣ Create Order
    const order = await Order.create({
      userId,
      totalPrice: cart.total,
      paymentMethod: paymentMethod | "card", // or cash_on_delivery
      orderStatus: "pending",
      paymentStatus: "pending",
      shippingAddress,
      phoneNumber,
    });

    // 3️⃣ Create OrderItems
    const orderItems = cart.cartItems.map((item) => ({
      orderId: order.id,
      productId: item.productId,
      quantity: item.quantity,
      price: item.product.price,
    }));
    await OrderItem.bulkCreate(orderItems);

    // 4️⃣ Clear Cart
    await CartItem.destroy({ where: { cartId: cart.id } });
    await cart.calculateTotals();

    // 5️⃣ Start Payment (Paymob)
    const auth = await axios.post("https://accept.paymob.com/api/auth/tokens", {
      api_key: process.env.PAYMOB_API_KEY,
    });
    const token = auth.data.token;

    const orderResponse = await axios.post(
      "https://accept.paymob.com/api/ecommerce/orders",
      {
        auth_token: token,
        delivery_needed: false,
        amount_cents: Math.round(order.totalPrice * 100),
        currency: "EGP",
        items: [],
      }
    );

    const paymobOrderId = orderResponse.data.id;

    const paymentKeyResponse = await axios.post(
      "https://accept.paymob.com/api/acceptance/payment_keys",
      {
        auth_token: token,
        amount_cents: Math.round(order.totalPrice * 100),
        order_id: paymobOrderId,
        expiration: 3600,
        billing_data: {
          first_name: req.user.name,
          last_name: req.user.name,
          email: req.user.email,
          phone_number: phoneNumber,
          city: req.body.city || "",
          country: "EG",
          street: req.body.street || "",
          building: req.body.building || "",
          floor: req.body.floor || "",
          apartment: req.body.apartment || "",
        },
        currency: "EGP",
        integration_id: process.env.PAYMOB_INTEGRATION_ID,
      }
    );

    const paymentToken = paymentKeyResponse.data.token;
    const iframeUrl = `https://accept.paymob.com/api/acceptance/iframes/${process.env.PAYMOB_IFRAME_ID}?payment_token=${paymentToken}`;

    // 6️⃣ Return Order + iframe URL
    res.status(201).json({
      message: "Order created successfully. Proceed to payment.",
      order,
      paymentUrl: iframeUrl,
    });
  } catch (error) {
    console.error(error.response?.data || error);
    res.status(500).json({ message: "Checkout failed", error: error.message });
  }
};

module.exports.getordersByUserId = async (req, res) => {
  try {
    const userId = req.user.id; // Assuming user ID is available in req.user
    const order = await Order.findAll({
      where: { userId },
      include: [
        {
          model: OrderItem,
          as: "orderItems",
          include: [
            {
              model: Product,
              as: "product",
            },
          ],
        },
      ],
    });
    if (!order) {
      return res.status(404).json({ message: "order not found" });
    }
    return res.json(order);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.patchOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user.id;

    let order = await Order.findOne({ where: { userId, id: id } });
    if (!order) {
      return res.status(404).json({ message: "order  not found" });
    }

    order.orderStatus = status;
    await order.save();

    return res.json(order);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.deleteOrderItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    let order = await Order.findOne({ where: { userId ,id:id} });
    if (!order) {
      return res.status(404).json({ message: "order not found" });
    }
    
    await order.destroy();
 
    return res.json({ message: "order item deleted" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.startPayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findByPk(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // 1️⃣ Get Paymob auth token
    const auth = await axios.post("https://accept.paymob.com/api/auth/tokens", {
      api_key: process.env.PAYMOB_API_KEY,
    });

    const token = auth.data.token;

    // 2️⃣ Register order in Paymob
    const orderResponse = await axios.post(
      "https://accept.paymob.com/api/ecommerce/orders",
      {
        auth_token: token,
        delivery_needed: false,
        amount_cents: Math.round(order.totalPrice * 100),
        currency: "EGP",
        items: [],
      }
    );

    const paymobOrderId = orderResponse.data.id;

    // 3️⃣ Generate payment key
    const paymentKeyResponse = await axios.post(
      "https://accept.paymob.com/api/acceptance/payment_keys",
      {
        auth_token: token,
        amount_cents: Math.round(order.totalPrice * 100),
        order_id: paymobOrderId,
        expiration: 3600,
        billing_data: {
          first_name: req.user.name,
          last_name: req.user.name,
          email: req.user.email,
          phone_number: order.phoneNumber,
          city: req.body.city || "",
          country: "EG",
          street: req.body.street || "",
        },
        currency: "EGP",
        integration_id: process.env.PAYMOB_INTEGRATION_ID,
      }
    );

    const paymentToken = paymentKeyResponse.data.token;

    // 4️⃣ Return iframe URL to frontend
    const iframeUrl = `https://accept.paymob.com/api/acceptance/iframes/${process.env.PAYMOB_IFRAME_ID}?payment_token=${paymentToken}`;
    res.json({ iframeUrl });
  } catch (err) {
    console.error(err.response?.data || err);
    res.status(500).json({ message: "Payment failed", error: err.message });
  }
};
