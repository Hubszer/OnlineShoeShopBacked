const UserModel = require('../models/UserModel');
const OrderModel = require('../models/productModel');

async function getUserProfile(req, res) {
    const userId = req.user.id;

    try {
        const user = await UserModel.getUserById(userId);

        if (!user) {
            return res.status(404).json({ message: 'Użytkownik nie znaleziony.' });
        }


        const orders = await OrderModel.getUserOrders(userId);

        res.status(200).json({ user, orders });
    } catch (err) {
        res.status(500).json({ message: 'Błąd serwera' });
    }
}

module.exports = { getUserProfile };
