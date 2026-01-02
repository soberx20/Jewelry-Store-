"use client";

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <div className="relative h-screen w-full overflow-hidden">
            {/* Background Image with Slow Zoom */}
            <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                        backgroundImage: 'url("/hero-jewellery.png")',
                    }}
                />
                {/* Dark Overlay for Readability */}
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <span className="text-gold-light tracking-[0.3em] uppercase text-sm md:text-base font-sans mb-4 block">
                        Est. 1985
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-ivory font-bold mb-6 tracking-wide drop-shadow-2xl">
                        ADORNED IN <span className="text-gold-metallic">HERITAGE.</span>
                    </h1>
                    <p className="text-ivory/90 text-lg md:text-xl font-sans max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                        Timeless designs for the modern royale. Handcrafted with precision, worn with pride.
                    </p>

                    <div className="mt-10 flex flex-col md:flex-row gap-6 justify-center">
                        <button className="px-8 py-4 bg-gold-metallic text-maroon font-serif font-bold tracking-widest hover:bg-gold-light transition-all duration-300 transform hover:scale-105">
                            EXPLORE COLLECTION
                        </button>
                        <button className="px-8 py-4 border border-ivory text-ivory font-serif tracking-widest hover:bg-ivory hover:text-maroon transition-all duration-300">
                            BOOK APPOINTMENT
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
