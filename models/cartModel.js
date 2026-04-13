const db = require('../config');

const getCartByUserId = async (userId) => {
    const query = `
        SELECT
            c.id AS cartId,
            c.total_price AS totalPrice,
            c.created_at AS createdAt,
            pc.Products_id AS productId,
            p.name AS productName,
            p.price AS productPrice,
            pc.quantity AS quantity
        FROM
            Cart c
                LEFT JOIN
            Product_cart pc ON c.id = pc.Cart_id
                LEFT JOIN
            Products p ON pc.Products_id = p.id
        WHERE
            c.Users_id = ?
    `;
    try {
        const [rows] = await db.query(query, [userId]);
        return rows;
    } catch (error) {
        throw new Error('Nie mozna pobrac koszyka');
    }
};


const addProductToCart = async (userId, productId, quantity) => {
    try {
        const [user] = await db.query('SELECT id FROM Users WHERE id = ?', [userId]);
        if (user.length === 0) {
            throw new Error('Nie znaleziono usera');
        }

        const [product] = await db.query('SELECT id, price FROM Products WHERE id = ?', [productId]);
        if (product.length === 0) {
            throw new Error('Nie znaleziono koszyka');
        }

        const [cart] = await db.query('SELECT id FROM Cart WHERE Users_id = ?', [userId]);
        let cartId;
        if (cart.length === 0) {
            const [result] = await db.query(
                'INSERT INTO Cart (Users_id, total_price, created_at) VALUES (?, ?, ?)',
                [userId, 0, new Date()]
            );
            cartId = result.insertId;
        } else {
            cartId = cart[0].id;
        }

        const [existingProduct] = await db.query(
            'SELECT * FROM Product_cart WHERE Cart_id = ? AND Products_id = ?',
            [cartId, productId]
        );
        if (existingProduct.length > 0) {
            const newQuantity = existingProduct[0].quantity + quantity;
            await db.query(
                'UPDATE Product_cart SET quantity = ? WHERE Cart_id = ? AND Products_id = ?',
                [newQuantity, cartId, productId]
            );
        } else {
            await db.query(
                'INSERT INTO Product_cart (Cart_id, Products_id, quantity) VALUES (?, ?, ?)',
                [cartId, productId, quantity]
            );
        }

        const [cartProducts] = await db.query(
            'SELECT SUM(p.price * pc.quantity) AS total_price FROM Product_cart pc JOIN Products p ON pc.Products_id = p.id WHERE pc.Cart_id = ?',
            [cartId]
        );
        const totalPrice = cartProducts[0].total_price;

        await db.query(
            'UPDATE Cart SET total_price = ? WHERE id = ?',
            [totalPrice, cartId]
        );

        return { cartId, productId, quantity, totalPrice };
    } catch (error) {
        throw new Error('Nie udalo sie dodać do koszyka');
    }
};

const clearCart = async (userId) => {
    try {
        await db.query('DELETE FROM Product_cart WHERE Cart_id IN (SELECT id FROM Cart WHERE Users_id = ?)', [userId]);
    } catch (error) {
        throw new Error('Nie można usunąć wózka');
    }
};

const deleteCart = async (userId) => {
    try {
        await db.query('DELETE FROM Cart WHERE Users_id = ?', [userId]);
    } catch (error) {
        throw new Error('Nie można usunąć wózka2');
    }
};

const createOrderFromCart = async (userId) => {
    try {
        const [cart] = await db.query('SELECT * FROM Cart WHERE Users_id = ?', [userId]);
        if (cart.length === 0) {
            throw new Error('User nie ma koszyka');
        }

        const cartId = cart[0].id;
        const [orderResult] = await db.query(
            'INSERT INTO Orders (User_id, date, totalPrice) VALUES (?, ?, ?)',
            [userId, new Date(), 0]
        );
        const orderId = orderResult.insertId;

        const [products] = await db.query(
            'SELECT Products_id, quantity FROM Product_cart WHERE Cart_id = ?',
            [cartId]
        );

        for (const product of products) {
            await db.query(
                'INSERT INTO Order_product (Order_id, Product_id, quantity) VALUES (?, ?, ?)',
                [orderId, product.Products_id, product.quantity]
            );
        }

        await db.query(
            'UPDATE Orders SET totalPrice = (SELECT SUM(p.price * op.quantity) FROM Order_product op JOIN Products p ON op.Product_id = p.id WHERE op.Order_id = ?) WHERE id = ?',
            [orderId, orderId]
        );

        await db.query('DELETE FROM Product_cart WHERE Cart_id = ?', [cartId]);
        await db.query('DELETE FROM Cart WHERE id = ?', [cartId]);

        return {
            orderId,
            totalPrice: cart[0].total_price,
            products
        };
    } catch (error) {
        throw new Error('Nie można stworzyć zamówienia z koszyka');
    }
};

module.exports = {
    getCartByUserId,
    addProductToCart,
    createOrderFromCart,
    clearCart,
    deleteCart
};
