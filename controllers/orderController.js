const orderModel = require('../models/orderModel');
const cartModel = require('../models/cartModel');
const { showOrders, showOrderDetails } = require("../models/orderModel");

async function placeOrder(req, res) {
    const { userId } = req.body;

    try {
        const cartItems = await cartModel.getCartByUserId(userId);

        if (cartItems.length === 0) {
            return res.status(400).json({ error: 'Koszyk jest pusty.' });
        }

        const totalPrice = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

        const orderId = await orderModel.createOrder(userId, totalPrice);

        for (const item of cartItems) {
            await orderModel.addOrderItem(orderId, item.Products_id, item.quantity, item.price);
        }
        await cartModel.clearCart(userId);

        res.status(200).json({ message: 'Zamówienie złożone pomyślnie.', orderId });
    } catch (error) {
        res.status(500).json({ error: 'Nie udało się złożyć zamówienia.' });
    }
}

async function getUserOrders(req, res) {
    const { userId } = req.params;

    try {
        const orders = await orderModel.showOrders(userId);

        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Wystapil blad z zamowieniami' });
    }
}

async function getOrderDetails(req, res) {
    const { orderId } = req.params;
    try {
        const orders = await orderModel.showOrderDetails(orderId);

        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Wystapil blad z zamowieniami' });
    }
}

module.exports = {
    placeOrder,
    getUserOrders,
    getOrderDetails
};
