import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import gsap from 'gsap';
import { ShoppingBag, User, LogOut, Search, Utensils, ArrowRight } from 'lucide-react';

const Navbar = () => {
    const { userInfo, logout } = useAuth();
    const { cartItems } = useCart();
    const navRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(navRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
        );
    }, []);

    return (
        <nav ref={navRef} className="bg-transparent absolute top-0 w-full z-50 px-8 py-6 flex justify-between items-center text-white">

            {/* Left Side: Navigation Links */}
            <div className="hidden md:flex items-center space-x-10 bg-white/5 backdrop-blur-sm px-8 py-3 rounded-full border border-white/10">
                <Link to="/" className="font-bold text-sm hover:text-red-500 transition-colors uppercase tracking-widest">Home</Link>
                <Link to="/menu" className="font-bold text-sm hover:text-red-500 transition-colors uppercase tracking-widest">Menu</Link>
                <Link to="/cart" className="font-bold text-sm hover:text-red-500 transition-colors uppercase tracking-widest flex items-center gap-2">
                    Cart
                    {cartItems.length > 0 && (
                        <span className="bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                            {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                        </span>
                    )}
                </Link>
            </div>

            {/* Center: Logo / Brand (Absolutely Positioned) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-red-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
                        <Utensils size={24} className="text-white" />
                    </div>
                    <div className="flex flex-col items-start leading-none relative z-10">
                        <span className="text-2xl font-black tracking-tighter drop-shadow-md">Foodie</span>
                    </div>
                </Link>
            </div>

            {/* Right Side Actions (Profile + Search) */}
            <div className="hidden md:flex items-center gap-4">
                {/* Moved CTA Buttons from Hero */}
                <Link to="/menu" className="group relative px-5 py-2 bg-white text-black rounded-full font-black text-xs overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                    <span className="relative z-10 flex items-center gap-1">
                        Order Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                </Link>

                {userInfo ? (
                    <div className="flex items-center gap-3">
                        {userInfo.isAdmin && (
                            <Link to="/admin/dashboard" className="text-xs font-bold text-red-500 hover:text-red-400 uppercase">Admin</Link>
                        )}
                        <button onClick={logout} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-300 hover:text-white">
                            <LogOut size={20} />
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="flex items-center gap-2 font-bold hover:text-red-500 transition-colors">
                        <User size={20} />
                        <span>Login</span>
                    </Link>
                )}

                {/* Search Bar */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Find food..."
                        className="bg-black/30 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-red-500 focus:bg-black/50 transition-all w-40 focus:w-60 placeholder-gray-500"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
