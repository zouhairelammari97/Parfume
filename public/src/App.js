@@ -0,0 +1,75 @@
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import About from './pages/About';

function App() {
const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('luxeScent_cart');
    return savedCart ? JSON.parse(savedCart) : [];
});

useEffect(() => {
    localStorage.setItem('luxeScent_cart', JSON.stringify(cart));
}, [cart]);

const addToCart = (product) => {
    setCart((prevCart) => {
    const existingItem = prevCart.find((item) => item.id === product.id);
    if (existingItem) {
        return prevCart.map((item) =>
        item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
    }
    return [...prevCart, product];
    });
};

const updateQuantity = (productId, newQuantity) => {
    setCart((prevCart) =>
    prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
    )
    );
};

const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
};

const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

return (
    <Router>
    <div className="App">
        <Navbar cartCount={cartCount} />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
        <Route
            path="/cart"
            element={
            <Cart
                cart={cart}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
            />
            }
        />
        <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
    </div>
    </Router>
);
}

export default App;