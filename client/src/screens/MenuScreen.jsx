import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FoodCard from '../components/FoodCard';
import Loader from '../components/Loader';
import Message from '../components/Message';
import gsap from 'gsap';

const MenuScreen = () => {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFoods = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/food');
                setFoods(data);
                setLoading(false);

                // Animate items in
                gsap.fromTo('.food-card',
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
                );
            } catch (err) {
                setError(err.response && err.response.data.message ? err.response.data.message : err.message);
                setLoading(false);
            }
        };

        fetchFoods();
    }, []);

    return (
        <div className="container mx-auto px-4 py-24 min-h-screen">
            <h1 className="text-4xl font-bold mb-10 text-center">Our <span className="text-primary">Menu</span></h1>

            {loading ? (
                <Loader />
            ) : error ? (
                <Message variant="danger">{error}</Message>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {foods.map((food) => (
                        <div key={food._id} className="food-card opacity-0">
                            <FoodCard food={food} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MenuScreen;
