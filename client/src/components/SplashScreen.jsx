import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const SplashScreen = ({ onComplete }) => {
    const containerRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                if (onComplete) onComplete();
            }
        });

        tl.to(textRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        })
            .to(textRef.current, {
                scale: 1.2,
                duration: 0.5,
                ease: "back.out(1.7)"
            })
            .to(containerRef.current, {
                y: "-100%",
                duration: 0.8,
                ease: "power4.inOut",
                delay: 0.3
            });

    }, [onComplete]);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] bg-[#0a0a0a] flex items-center justify-center">
            <h1 ref={textRef} className="text-6xl md:text-8xl font-bold translate-y-10 opacity-0">
                <span className="text-white">Food</span><span className="text-red-500">ie</span>
            </h1>
        </div>
    );
};

export default SplashScreen;
