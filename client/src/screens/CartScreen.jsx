import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, ShoppingBag } from 'lucide-react';
import axios from 'axios';

const CartScreen = () => {
    const { cartItems, removeFromCart, clearCart } = useCart();
    const { userInfo } = useAuth();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const tax = subtotal * 0.15;
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + tax + shipping;

    const placeOrderHandler = async () => {
        if (!userInfo) {
            navigate('/login?redirect=cart');
            return;
        }

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            await axios.post('http://localhost:5000/api/orders', {
                orderItems: cartItems,
                shippingAddress: { // Placeholder for now or get from user profile
                    address: userInfo.address || '123 Main St',
                    city: 'Food City',
                    postalCode: '12345',
                    country: 'Foodland'
                },
                paymentMethod: 'PayPal',
                itemsPrice: subtotal,
                taxPrice: tax,
                shippingPrice: shipping,
                totalPrice: total,
            }, config);

            clearCart();
            navigate('/'); // Or to order success page
            alert('Order Placed Successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to place order');
        }
    };

    return (
        <div className="container mx-auto px-4 py-24 min-h-screen">
            <h1 className="text-3xl font-bold mb-8">Shopping <span className="text-primary">Cart</span></h1>

            {cartItems.length === 0 ? (
                <div className="text-center py-20 bg-dark/50 rounded-2xl border border-gray-800">
                    <ShoppingBag size={64} className="mx-auto text-gray-600 mb-4" />
                    <h2 className="text-2xl text-gray-400 mb-4">Your cart is empty</h2>
                    <Link to="/menu" className="bg-primary text-white px-6 py-2 rounded-full hover:bg-red-600 transition-colors">
                        Browse Menu
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-2/3">
                        <div className="bg-dark/50 rounded-2xl border border-gray-800 p-6">
                            {cartItems.map((item) => (
                                <div key={item.product} className="flex items-center justify-between border-b border-gray-700 py-4 last:border-0">
                                    <div className="flex items-center gap-4">
                                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                                        <div>
                                            <Link to={`/properties/${item.product}`} className="text-lg font-semibold hover:text-primary">{item.name}</Link>
                                            <p className="text-gray-400">${item.price}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <span className="font-medium">Qty: {item.qty}</span>
                                        <button
                                            onClick={() => removeFromCart(item.product)}
                                            className="text-red-500 hover:text-red-400"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/3">
                        <div className="bg-dark/50 rounded-2xl border border-gray-800 p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                            <div className="space-y-2 mb-6 text-gray-300">
                                <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                                <div className="flex justify-between"><span>Tax (15%)</span><span>${tax.toFixed(2)}</span></div>
                                <div className="flex justify-between"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
                                <div className="border-t border-gray-700 pt-2 mt-2 flex justify-between text-white font-bold text-lg">
                                    <span>Total</span><span>${total.toFixed(2)}</span>
                                </div>
                            </div>
                            <button
                                onClick={placeOrderHandler}
                                className="w-full bg-primary hover:bg-red-600 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-red-900/40"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartScreen;
