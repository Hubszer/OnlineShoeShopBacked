const CartModel = require('../models/cartModel');

async function getCartByUserId(req, res) {
    try {
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).json({ message: 'Brak identyfikatora użytkownika.' });
        }

        const cart = await CartModel.getCartByUserId(userId);

        if (!cart) {
            return res.status(404).json({ message: 'Koszyk nie został znaleziony.' });
        }

        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: 'Wystąpił błąd serwera.' });
    }
}

async function addToCart(req, res) {
    const { userId, productId, quantity } = req.body;

    try {
        const result = await CartModel.addProductToCart(userId, productId, quantity);

        res.status(200).json({
            message: 'Dodano do koszyka',
            cart: result
        });
    } catch (error) {
        res.status(500).json({
            message: 'Blad w dodawaniu do koszyka',
            error: error.message
        });
    }
}

async function createOrderFromCart(req, res) {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({ message: 'User ID is required' });
    }

    try {
        const order = await CartModel.createOrderFromCart(userId);

        res.status(201).json(order);
    } catch (error) {

        return res.status(500).json({ message: 'Failed to create order', error: error.message });
    }
}

async function removeCart(req, res) {
    const { userId } = req.params;

    try {
        await CartModel.clearCart(userId);
        await CartModel.deleteCart(userId);

        return res.status(200).json({ success: true, message: 'Wszystkie produkty zostały pomyślnie usunięte z koszyka.' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Wystąpił błąd podczas usuwania produktów z koszyka.' });
    }
}

module.exports = {
    addToCart,
    getCartByUserId,
    createOrderFromCart,
    removeCart
};
