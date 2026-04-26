const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    const order = new Order({
      userId: req.user.id,
      items,
      totalAmount
    });

    await order.save();

    res.json({ message: "Order placed 💖", order });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrders = async (req, res) => {
  const orders = await Order.find({ userId: req.user.id });
  res.json(orders);
};