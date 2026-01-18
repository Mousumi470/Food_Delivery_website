import React from 'react';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const FoodCard = ({ food }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(food, 1);
    };

    return (
        <div className="bg-dark/50 border border-gray-800 rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:transform hover:-translate-y-1 group">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={food.image}
                    alt={food.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-80"></div>
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white truncate">{food.name}</h3>
                    <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm font-semibold">
                        ${food.price.toFixed(2)}
                    </span>
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{food.description}</p>

                <div className="flex justify-between items-center">
                    <span className="text-yellow-500 text-sm">
                        {'★'.repeat(Math.round(food.rating))} <span className="text-gray-600">({food.numReviews})</span>
                    </span>

                    <button
                        onClick={handleAddToCart}
                        className="bg-white text-dark p-2 rounded-full hover:bg-primary hover:text-white transition-colors"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
