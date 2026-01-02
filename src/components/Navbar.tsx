"use client";

import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../store/useCart';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const cartItems = useCart((state) => state.items);
    const toggleCart = useCart((state) => state.toggleCart);

    return (
        <nav className="fixed w-full z-50 bg-ivory/80 backdrop-blur-md border-b border-gold-metallic/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <h1 className="text-2xl md:text-3xl font-serif text-emerald tracking-wider font-bold">
                            NAINA
                        </h1>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#" className="text-ivory hover:text-gold-light transition-colors duration-300 font-sans tracking-wide">COLLECTIONS</a>
                        <a href="#" className="text-ivory hover:text-gold-light transition-colors duration-300 font-sans tracking-wide">BESPOKE</a>
                        <a href="#" className="text-ivory hover:text-gold-light transition-colors duration-300 font-sans tracking-wide">OUR STORY</a>
                        <button
                            onClick={toggleCart}
                            className="relative p-2 text-gold-metallic hover:text-ivory transition-colors duration-300"
                        >
                            <ShoppingBag size={24} />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-emerald text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartItems.length}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center text-ivory">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gold-metallic hover:text-ivory p-2"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                        <button
                            onClick={toggleCart}
                            className="ml-4 relative p-2 text-emerald hover:text-gold-dark"
                        >
                            <ShoppingBag size={24} />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-ruby text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartItems.length}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-ivory border-t border-gold-metallic/20"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <a href="#" className="block px-3 py-2 text-charcoal hover:text-emerald font-sans">Collections</a>
                            <a href="#" className="block px-3 py-2 text-charcoal hover:text-emerald font-sans">Bespoke</a>
                            <a href="#" className="block px-3 py-2 text-charcoal hover:text-emerald font-sans">Our Story</a>
                            <a href="#" className="block px-3 py-2 text-charcoal hover:text-emerald font-sans">Contact</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
