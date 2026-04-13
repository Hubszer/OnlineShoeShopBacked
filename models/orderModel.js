const db = require('../config');


const createOrder = async (userId, totalPrice) => {
    try {
        const [result] = await db.query(
            'INSERT INTO Orders (Users_id, total_price, created_at) VALUES (?, ?, ?)',
            [userId, totalPrice, new Date()]
        );
        return result.insertId;
    } catch (error) {

        throw error;
    }
};

const addOrderItem = async (orderId, productId, quantity, price) => {
    try {
        await db.query(
            'INSERT INTO Order_items (Orders_id, Products_id, quantity, price) VALUES (?, ?, ?, ?)',
            [orderId, productId, quantity, price]
        );
    } catch (error) {
        throw error;
    }
};


const showOrders = async (userId) => {
    try {
        const [orders] = await db.query(
            'SELECT * FROM Orders WHERE User_id = ?',
            [userId]
        );
        return orders;
    } catch (error) {
        throw error;
    }
};


const showOrderDetails = async (orderId) => {
    try {
        const [products] = await db.query(
            `SELECT
                 o.id AS OrderID,
                 o.date AS OrderDate,
                 o.totalPrice AS TotalPrice,
                 p.name AS ProductName,
                 p.price AS ProductPrice,
                 op.quantity AS ProductQuantity
             FROM Orders o
                      JOIN Order_product op ON o.id = op.Order_id
                      JOIN Products p ON op.Product_id = p.id
             WHERE o.id = ?;`,
            [orderId]
        );
        return products;
    } catch (error) {
        throw error;
    }
};

module.exports = {
    createOrder,
    addOrderItem,
    showOrders,
    showOrderDetails
};
