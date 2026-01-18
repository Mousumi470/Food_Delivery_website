import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import Message from '../components/Message';

const AdminDashboard = () => {
    const { userInfo } = useAuth();
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [foods, setFoods] = useState([]); // In a real app, pagination needed
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('orders'); // orders or foods

    // Form state for creating food
    const [newFood, setNewFood] = useState({ name: '', price: '', category: '', image: '', description: '' });

    useEffect(() => {
        if (!userInfo || !userInfo.isAdmin) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${userInfo.token}` },
                };

                const ordersRes = await axios.get('http://localhost:5000/api/orders', config);
                const foodsRes = await axios.get('http://localhost:5000/api/food'); // Public route, but ok

                setOrders(ordersRes.data);
                setFoods(foodsRes.data);
                setLoading(false);
            } catch (err) {
                setError(err.response && err.response.data.message ? err.response.data.message : err.message);
                setLoading(false);
            }
        };

        fetchData();
    }, [userInfo, navigate]);

    const markAsDelivered = async (id) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${userInfo.token}` },
            };
            await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status: "Delivered" }, config);
            // Refresh
            const { data } = await axios.get('http://localhost:5000/api/orders', config);
            setOrders(data);
        } catch (err) {
            console.error(err);
        }
    };

    const createFoodHandler = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${userInfo.token}` },
            };
            await axios.post('http://localhost:5000/api/food', newFood, config);
            // Refresh
            const { data } = await axios.get('http://localhost:5000/api/food');
            setFoods(data);
            setNewFood({ name: '', price: '', category: '', image: '', description: '' });
            alert('Food Created');
        } catch (err) {
            console.error(err);
            alert('Error creating food');
        }
    };

    return (
        <div className="container mx-auto px-4 py-24 min-h-screen">
            <h1 className="text-3xl font-bold mb-8">Admin <span className="text-primary">Dashboard</span></h1>

            <div className="flex space-x-4 mb-8">
                <button
                    onClick={() => setActiveTab('orders')}
                    className={`px-4 py-2 rounded ${activeTab === 'orders' ? 'bg-primary text-white' : 'bg-gray-800 text-gray-300'}`}
                >
                    Orders
                </button>
                <button
                    onClick={() => setActiveTab('foods')}
                    className={`px-4 py-2 rounded ${activeTab === 'foods' ? 'bg-primary text-white' : 'bg-gray-800 text-gray-300'}`}
                >
                    Menu Management
                </button>
            </div>

            {loading ? <Loader /> : error ? <Message variant="danger">{error}</Message> : (
                <>
                    {activeTab === 'orders' && (
                        <div className="overflow-x-auto bg-dark/50 p-6 rounded-2xl border border-gray-800">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-gray-400 border-b border-gray-700">
                                        <th className="p-3">ID</th>
                                        <th className="p-3">User</th>
                                        <th className="p-3">Total</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order._id} className="border-b border-gray-800 hover:bg-gray-800/30">
                                            <td className="p-3 text-sm font-mono text-gray-500">{order._id.substring(0, 10)}...</td>
                                            <td className="p-3">{order.user ? order.user.name : 'Unknown'}</td>
                                            <td className="p-3">${order.totalPrice.toFixed(2)}</td>
                                            <td className="p-3">
                                                <span className={`px-2 py-1 rounded text-xs ${order.isDelivered ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'
                                                    }`}>
                                                    {order.isDelivered ? 'Delivered' : 'Pending'}
                                                </span>
                                            </td>
                                            <td className="p-3">
                                                {!order.isDelivered && (
                                                    <button
                                                        onClick={() => markAsDelivered(order._id)}
                                                        className="bg-primary hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                                                    >
                                                        Mark Delivered
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'foods' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Food List */}
                            <div className="bg-dark/50 p-6 rounded-2xl border border-gray-800 h-96 overflow-y-auto">
                                <h3 className="text-xl font-bold mb-4">Existing Items</h3>
                                <ul className="space-y-4">
                                    {foods.map(food => (
                                        <li key={food._id} className="flex justify-between items-center bg-black/30 p-3 rounded">
                                            <div className="flex items-center space-x-3">
                                                <img src={food.image} alt={food.name} className="w-10 h-10 rounded object-cover" />
                                                <div>
                                                    <p className="font-semibold">{food.name}</p>
                                                    <p className="text-sm text-gray-500">${food.price}</p>
                                                </div>
                                            </div>
                                            {/* Edit/Delete buttons would go here */}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Create Form */}
                            <div className="bg-dark/50 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-bold mb-4">Add New Item</h3>
                                <form onSubmit={createFoodHandler} className="space-y-4">
                                    <input className="w-full bg-black/30 border border-gray-700 p-2 rounded text-white" placeholder="Name" value={newFood.name} onChange={e => setNewFood({ ...newFood, name: e.target.value })} required />
                                    <input className="w-full bg-black/30 border border-gray-700 p-2 rounded text-white" placeholder="Price" type="number" value={newFood.price} onChange={e => setNewFood({ ...newFood, price: e.target.value })} required />
                                    <input className="w-full bg-black/30 border border-gray-700 p-2 rounded text-white" placeholder="Category" value={newFood.category} onChange={e => setNewFood({ ...newFood, category: e.target.value })} required />
                                    <input className="w-full bg-black/30 border border-gray-700 p-2 rounded text-white" placeholder="Image URL" value={newFood.image} onChange={e => setNewFood({ ...newFood, image: e.target.value })} required />
                                    <textarea className="w-full bg-black/30 border border-gray-700 p-2 rounded text-white" placeholder="Description" value={newFood.description} onChange={e => setNewFood({ ...newFood, description: e.target.value })} required />
                                    <button type="submit" className="w-full bg-primary text-white py-2 rounded hover:bg-red-600 transition-colors">Add Item</button>
                                </form>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default AdminDashboard;
