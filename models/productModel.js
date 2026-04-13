const db = require('../config');

async function getAllProducts() {
    const [rows] = await db.query('SELECT * FROM products');
    return rows;
}

async function addProduct(product) {
    const { name, brand, price, description } = product;
    await db.query(
        'INSERT INTO products (name, brand, price, description) VALUES (?, ?, ?, ?)', [name, brand, price, description]
    );
}

async function getProductById(id) {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
}

async function updateProduct(id,product) {
    const { name, brand, price, description } = product;
    await db.query(
        'UPDATE products SET name = ?, brand = ?, price = ?, description = ? WHERE id = ?',
        [name, brand, price, description, id]);
}



async function deleteProduct(id) {
    await db.query('DELETE FROM products WHERE id = ?', [id]);
}

module.exports = { getAllProducts, addProduct, getProductById,updateProduct,deleteProduct };