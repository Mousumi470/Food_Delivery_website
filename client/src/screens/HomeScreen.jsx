import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import SplashScreen from '../components/SplashScreen';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, ShieldCheck, Truck, CircleDot, Flame, Plus } from 'lucide-react';

import burgerImg from '../assets/food/burger.png';
import pizzaImg from '../assets/food/pizza.png';
import sushiImg from '../assets/food/sushi.png';
import saladImg from '../assets/food/salad.png';

// Expanded Categories List with reused images as placeholders
const categories = [
    { id: 1, name: 'Gourmet Burgers', image: burgerImg, count: 'Hand-Drafted' },
    { id: 2, name: 'Artisan Pizzas', image: pizzaImg, count: 'Stone Baked' },
    { id: 3, name: 'Premium Sushi', image: sushiImg, count: 'Chef Special' },
    { id: 4, name: 'Zen Bowls', image: saladImg, count: 'Organic Greens' },
    { id: 5, name: 'French Fries', image: burgerImg, count: 'Crispy Gold' },
    { id: 6, name: 'Wok Noodles', image: saladImg, count: 'Spicy Blend' },
    { id: 7, name: 'Paneer Wraps', image: sushiImg, count: 'Fresh Rolls' },
    { id: 8, name: 'Popcorn', image: pizzaImg, count: 'Movie Time' },
];

const features = [
    { icon: <Clock size={32} className="text-red-500" />, title: 'Lightning Speed', desc: 'From our kitchen to your table in minutes.' },
    { icon: <ShieldCheck size={32} className="text-red-500" />, title: 'Elite Quality', desc: 'Sourced from the finest local farms.' },
    { icon: <Truck size={32} className="text-red-500" />, title: 'Royal Shipping', desc: 'Complimentary delivery on exclusive orders.' },
];

const vegItems = [
    { id: 101, name: "Margherita Royal", price: "$12.99", desc: "Italian perfection with buffalo mozzarella and heritage basil.", image: pizzaImg, rating: 4.8 },
    { id: 102, name: "Emperor's Caesar", price: "$9.99", desc: "Crisp romaine hearts, aged parmesan, and truffle dressing.", image: saladImg, rating: 4.6 },
    { id: 103, name: "The Verdant Burger", price: "$11.49", desc: "Premium black bean patty topped with smashed avocado.", image: burgerImg, rating: 4.7 },
    { id: 104, name: "Truffle Funghi", price: "$14.49", desc: "Wild mushrooms, truffle oil, and thyme.", image: pizzaImg, rating: 4.9 },
    { id: 105, name: "Paneer Tikka", price: "$10.99", desc: "Spiced paneer cubes grilled to perfection.", image: saladImg, rating: 4.5 },
];

const nonVegItems = [
    { id: 201, name: "Double Smash King", price: "$14.99", desc: "Double wagyu blend patties, secret sauce, brioche bun.", image: burgerImg, rating: 4.9 },
    { id: 202, name: "Sapporo Platter", price: "$22.99", desc: "Exquisite selection of air-flown sashimi and rolls.", image: sushiImg, rating: 4.8 },
    { id: 203, name: "Inferno Feast", price: "$16.99", desc: "Spicy calabrese salami, chili honey, fior di latte.", image: pizzaImg, rating: 4.7 },
    { id: 204, name: "BBQ Bacon Blast", price: "$15.99", desc: "Smoked bacon, onion rings, and BBQ sauce.", image: burgerImg, rating: 4.8 },
    { id: 205, name: "Chicken Teriyaki", price: "$13.49", desc: "Glazed chicken strips with sesame seeds.", image: burgerImg, rating: 4.6 },
];

// Refactored FoodCard to Horizontal List Item
const FoodCard = ({ item, type }) => (
    <div className="group relative flex items-center gap-4 p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors duration-300">

        {/* Left: Small Image & Badge */}
        <div className="relative shrink-0">
            <div className="w-[180px] h-[180px] rounded-lg bg-white/5 flex items-center justify-center p-1">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain drop-shadow-md transform group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="absolute -top-1 -right-1 z-20 bg-black/80 backdrop-blur-md p-0.5 rounded-full border border-white/10">
                <CircleDot size={10} className={type === 'veg' ? "text-green-500" : "text-red-500"} fill="currentColor" />
            </div>
        </div>

        {/* Center: Info */}
        <div className="flex-grow min-w-0">
            <div className="flex justify-between items-start mb-0.5">
                <h3 className="text-sm font-bold text-white leading-tight truncate pr-2">{item.name}</h3>
                <div className="flex items-center gap-0.5 text-yellow-400 text-[10px] font-bold shrink-0 bg-yellow-400/10 px-1 py-0.5 rounded">
                    <Star size={8} fill="currentColor" /> {item.rating}
                </div>
            </div>
            <p className="text-gray-400 text-[10px] line-clamp-1 leading-relaxed font-light mb-1.5 w-[90%]">
                {item.desc}
            </p>
            <div className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                {item.price}
            </div>
        </div>

        {/* Right: Add Button */}
        <button className={`shrink-0 px-3 py-1.5 rounded-full font-bold text-[10px] transition-all shadow-md transform active:scale-95 flex items-center gap-1 ${type === 'veg' ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:shadow-green-900/50' : 'bg-gradient-to-r from-red-600 to-orange-600 hover:shadow-red-900/50'} text-white`}>
            Add <Plus size={10} strokeWidth={3} />
        </button>
    </div>
);

const SectionHeader = ({ title, subtitle, icon: Icon, colorClass }) => (
    <div className="flex flex-col items-center mb-8 text-center transform hover:scale-105 transition-transform duration-500">
        <div className={`p-2.5 rounded-full bg-gradient-to-tr ${colorClass} bg-opacity-10 mb-3 shadow-[0_0_20px_rgba(0,0,0,0.5)]`}>
            <Icon size={28} className="text-white drop-shadow-lg" />
        </div>
        <h2 className="text-3xl md:text-4xl font-black mb-1 tracking-tighter">
            {title}
        </h2>
        <div className="h-1 w-16 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 mb-1"></div>
        <p className="text-gray-400 text-xs font-light tracking-wide uppercase">{subtitle}</p>
    </div>
);

const HomeScreen = () => {
    const [showSplash, setShowSplash] = useState(true);

    return (
        <>
            {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

            <div className={`min-h-screen bg-[#0a0a0a] text-white font-sans transition-opacity duration-1000 overflow-hidden ${showSplash ? 'opacity-0' : 'opacity-100'}`}>
                <HeroSection />

                {/* Categories Section */}
                <section className="py-16 container mx-auto px-4 relative">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

                    <div className="relative z-10">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-black mb-1">Curated <span className="text-red-500">Collections</span></h2>
                            <p className="text-gray-400 text-xs">Explore premium tastes defining the city.</p>
                        </div>

                        {/* Updated Grid for Categories - 8 items, 4 per row */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
                            {categories.map((cat) => (
                                <div key={cat.id} className="group relative perspective-1000 cursor-pointer">
                                    <div className="absolute inset-0 bg-gradient-to-b from-gray-800/50 to-black rounded-2xl transform rotate-x-12 scale-90 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                                    <div className="bg-[#161616] p-4 rounded-2xl border border-white/5 hover:border-red-500/30 transition-all duration-500 text-center transform group-hover:translate-y-[-5px] group-hover:shadow-[0_20px_40px_-15px_rgba(239,68,68,0.2)]">
                                        {/* Reduced height to h-9 to make pictures smaller */}
                                        <div className="relative h-9 mb-2 group-hover:scale-110 transition-transform duration-500">
                                            <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full scale-75"></div>
                                            <img src={cat.image} alt={cat.name} className="w-full h-full object-contain relative z-10" />
                                        </div>
                                        <h3 className="text-sm font-bold mb-0.5 text-white">{cat.name}</h3>
                                        <p className="text-[9px] font-bold tracking-widest text-red-500 uppercase">{cat.count}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Veg Section */}
                <section className="py-16 relative bg-gradient-to-b from-[#0a0a0a] to-[#0f1710] overflow-hidden">
                    {/* Background Decoration - Salad Image */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[40%] md:w-[35%] opacity-30 pointer-events-none z-0">
                        <img src={saladImg} alt="Fresh Salad" className="w-full h-full object-contain rotate-12 drop-shadow-2xl" />
                    </div>

                    <div className="container mx-auto px-4 relative z-10">
                        <SectionHeader
                            title={<>Nature's <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Finest</span></>}
                            subtitle="Pure Vegetarian Delicacies"
                            icon={CircleDot}
                            colorClass="from-green-500 to-emerald-700"
                        />
                        {/* Changed Grid to Stacked List */}
                        <div className="flex flex-col max-w-2xl mx-auto bg-[#161616]/80 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden">
                            {vegItems.map((item) => (
                                <FoodCard key={item.id} item={item} type="veg" />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Non-Veg Section */}
                <section className="py-16 relative bg-gradient-to-b from-[#0f1710] to-[#120505] overflow-hidden">
                    {/* Background Decoration - Burger Image */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[40%] md:w-[35%] opacity-30 pointer-events-none z-0">
                        <img src={burgerImg} alt="Juicy Burger" className="w-full h-full object-contain -rotate-12 drop-shadow-2xl" />
                    </div>

                    <div className="container mx-auto px-4 relative z-10">
                        <SectionHeader
                            title={<>Carnivore <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">Kingdom</span></>}
                            subtitle="Sizzling Meat Feasts"
                            icon={Flame}
                            colorClass="from-red-500 to-orange-700"
                        />
                        {/* Changed Grid to Stacked List */}
                        <div className="flex flex-col max-w-2xl mx-auto bg-[#161616]/80 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden">
                            {nonVegItems.map((item) => (
                                <FoodCard key={item.id} item={item} type="non-veg" />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20 container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((feature, idx) => (
                            <div key={idx} className="relative group p-1">
                                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-duration-500"></div>
                                <div className="relative bg-[#141414] p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center transition-all duration-300 group-hover:-translate-y-2">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/10 to-orange-500/10 flex items-center justify-center mb-4 rotate-3 group-hover:rotate-6 transition-transform">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-lg font-black mb-2 text-white">{feature.title}</h3>
                                    <p className="text-gray-400 text-xs leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
};

export default HomeScreen;
