const ProductModel = require('../models/productModel');

async function listProducts(req, res) {
    const products = await ProductModel.getAllProducts();
    // res.render('index', { products });
    res.json(products);
}

async function showAddProductForm(req, res) {
    res.render('addProduct');
}

async function addProduct(req, res) {
    const { name, brand, price, description } = req.body;
    const newProduct = { name, brand, price, description };
    await ProductModel.addProduct(newProduct);
    res.json('Udalo sie dodac do bazy');

}

async function showProductDetails(req, res) {
    const product = await ProductModel.getProductById(req.params.id);
    if (product) {
        res.json(  product );
    } else {
        res.status(404).send('Product nie zostal znaleziony');
    }
}

async function showUpdateProductForm(req, res) {
    const product = await ProductModel.getProductById(req.params.id);
    if (product) {
        res.render('updateProduct', { product });
    } else {
        res.status(404).send('Produkt nie został znaleziony');
    }
}

async function updateProduct(req, res) {
    const { name, brand, price, description } = req.body;
    const updatedProduct = { name, brand, price, description };

    try {
        const product = await ProductModel.getProductById(req.params.id);
        if (!product) {
            return res.status(404).send('Produkt nie został znaleziony');
        }

        await ProductModel.updateProduct(req.params.id, updatedProduct);
        res.json('Produkt został zaktualizowany');
    } catch (error) {
        res.status(500).send('Wystąpił błąd podczas aktualizacji produktu');
    }

}
async function deleteProduct(req, res) {
    const { id } = req.params;

    try {
        const product = await ProductModel.getProductById(id);
        if (!product) {
            return res.status(404).send('Produkt nie został znaleziony');
        }
        await ProductModel.deleteProduct(id);
        res.json({ message: 'Produkt został usunięty' });
    } catch (error) {
        res.status(500).send('Wystąpił błąd podczas usuwania produktu');
    }
}

async function showDeleteProductForm(req, res) {
    const product = await ProductModel.getProductById(req.params.id);
    if (product) {
        res.render('productDelete', { product })
    } else {
        res.status(404).send('Produkt nie został znaleziony');
    }
}
module.exports = { listProducts, showAddProductForm, addProduct, showProductDetails, updateProduct,showUpdateProductForm ,deleteProduct,showDeleteProductForm};