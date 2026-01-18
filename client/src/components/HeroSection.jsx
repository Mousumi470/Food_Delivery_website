import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import heroBg from '../assets/food/hero_bg.png';
import { ArrowRight, Star } from 'lucide-react';

const HeroSection = () => {
    const textRef = useRef(null);
    const imageRef = useRef(null);
    const badgeRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        // Reveal Text
        tl.fromTo(textRef.current.children,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
        )
            // Reveal Image
            .fromTo(imageRef.current,
                { scale: 0.8, opacity: 0, x: 50 },
                { scale: 1, opacity: 1, x: 0, duration: 1.2, ease: 'power3.out' },
                "-=0.8"
            )
            // Reveal Badge
            .fromTo(badgeRef.current,
                { scale: 0, rotation: -45 },
                { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.7)' },
                "-=0.5"
            );
    }, []);

    return (
        <div className="relative w-full min-h-screen bg-[#0a0a0a] overflow-hidden flex items-center justify-center pt-40">
            {/* Ambient Background Glows */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-red-600/10 rounded-full blur-[150px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[120px]"></div>
                <div className="absolute top-[20%] right-[30%] w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">

                {/* Left Content */}
                <div ref={textRef} className="flex flex-col items-start space-y-8 max-w-2xl">
                    <div className="inline-flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-bold tracking-widest text-gray-300 uppercase">
                            Premium Delivery Service
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[1.1] text-white tracking-tight">
                        Taste the <br />
                        <span className="text-gradient-gold relative inline-block">
                            Extraordinary
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-red-600 opacity-80" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7516 1.87973 66.8688 -2.48624 100.279 2.5085C133.565 7.48545 174.457 10.9572 197.922 4.41943" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>

                            {/* 3D 25% OFF Badge - Exciting Starburst Style */}
                            <div className="absolute top-1/2 left-full -translate-y-1/2 translate-x-48 w-[180px] h-[180px] flex items-center justify-center pointer-events-none z-0">
                                <div className="animate-float-slow relative w-full h-full flex items-center justify-center transform rotate-[12deg] hover:rotate-[20deg] transition-transform duration-500">
                                    {/* Starburst SVG Background */}
                                    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                                        <defs>
                                            <linearGradient id="badgeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#ef4444" />
                                                <stop offset="100%" stopColor="#b91c1c" />
                                            </linearGradient>
                                        </defs>
                                        <path fill="url(#badgeGradient)" d="M100 0 L122.5 45.9 L170.7 35.4 L148.2 81.2 L195.1 100 L148.2 118.8 L170.7 164.6 L122.5 154.1 L100 200 L77.5 154.1 L29.3 164.6 L51.8 118.8 L4.9 100 L51.8 81.2 L29.3 35.4 L77.5 45.9 Z" stroke="#fff" strokeWidth="4" />
                                    </svg>

                                    {/* Text Content */}
                                    <div className="relative z-10 text-center transform -skew-y-3">
                                        <span className="block text-xl font-bold text-yellow-200 tracking-widest leading-none mb-1 drop-shadow-md">UPTO</span>
                                        <span className="block text-5xl font-black text-white leading-none drop-shadow-lg"
                                            style={{ textShadow: '2px 2px 0 #7f1d1d, 4px 4px 0 rgba(0,0,0,0.4)' }}>
                                            25%
                                        </span>
                                        <span className="block text-3xl font-black text-yellow-300 leading-none mt-1 drop-shadow-md">OFF</span>
                                    </div>
                                </div>
                            </div>
                        </span>
                    </h1>

                    <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-lg">
                        Experience culinary perfection. From Michelin-star recipes to your dining table, we deliver more than just food — we deliver moments.
                    </p>

                    <div className="flex items-center gap-4 pt-6 text-sm font-medium text-gray-500">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-gray-800 flex items-center justify-center overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                        <p><span className="text-white font-bold">5000+</span> Happy Gourmets</p>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative h-full flex justify-center lg:justify-end items-center pointer-events-none">
                    <div ref={imageRef} className="relative w-[90%] md:w-[80%] lg:w-full max-w-[600px] aspect-square animate-float-slow">
                        {/* Glows */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-red-600/20 rounded-full blur-[60px] transform scale-90"></div>

                        <img
                            src={heroBg}
                            alt="Signature Dish"
                            className="relative w-full h-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)] z-10"
                        />

                        {/* Floating Badge */}
                        <div ref={badgeRef} className="absolute bottom-[10%] left-[-5%] md:left-0 z-20 pointer-events-auto">
                            <div className="bg-[#121212]/90 backdrop-blur-xl border border-white/10 p-4 pr-6 rounded-2xl shadow-2xl flex items-center gap-4 transform rotate-[-6deg] hover:rotate-0 transition-transform duration-300 cursor-default">
                                <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-black shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                                    <Star size={24} fill="currentColor" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-lg leading-none">4.9/5</p>
                                    <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mt-1">Top Rated</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
