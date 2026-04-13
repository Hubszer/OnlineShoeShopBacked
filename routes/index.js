const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');
const UserController = require('../controllers/userController');
const CartController = require('../controllers/cartController');
const OrderController = require('../controllers/orderController');

const cors = require('cors');
const userController = require("../controllers/userController");
router.use(cors());


router.get('/', ProductController.listProducts);
router.get('/add', ProductController.showAddProductForm);
router.post('/add', ProductController.addProduct);
router.get('/product/:id', ProductController.showProductDetails);


router.get('/delete/:id', ProductController.showDeleteProductForm);
router.post('/delete/:id', ProductController.deleteProduct);

router.get('/edit/:id', ProductController.showUpdateProductForm);
router.post('/edit/:id', ProductController.updateProduct);



router.put(`/editUser`,UserController.editProfile)

router.get('/register', UserController.registerForm);
router.post('/register', UserController.register);

router.get('/login', UserController.loginForm);
router.post('/login', UserController.login);

router.get('/logout', UserController.logoutForm);
router.post('/logout', UserController.logout);

router.get('/users', UserController.listUsers);

router.get('/order/:userId', OrderController.getUserOrders);
router.get('/orderDetails/:orderId', OrderController.getOrderDetails);



// router.get('/cart', CartController.listCarts);
// router.get('/cart/:id', CartController.getCartById);
// router.post('/add-cart', CartController.addCart);
// router.put('/update-cart/:id', CartController.updateCart);
// router.delete('/delete-cart/:id', CartController.deleteCart);
// router.get('/user-cart/:userId', CartController.getCartByUserId);

// router.post('/addCart', CartController.addProductsToCart);
// router.get('/cart/:cartId',CartController.getCartContents)
// router.post(`/cart/:userId/add/:productId/:quantity`, CartController.addToCart);

router.post(`/addToCart`, CartController.addToCart);

router.delete(`/removeCart`, CartController.removeCart);


router.get('/cart/:userId', CartController.getCartByUserId);
router.post('/checkout', CartController.createOrderFromCart);



module.exports = router;