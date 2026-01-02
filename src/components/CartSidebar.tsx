"use client";

import { useCart } from '../store/useCart';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartSidebar() {
    const { items, isOpen, toggleCart, removeFromCart } = useCart();

    const total = items.reduce((sum, item) => sum + item.price, 0);

    const handleWhatsAppCheckout = () => {
        // Basic phone number or user's placeholder
        const phoneNumber = "923000000000"; // Replace with actual number

        // Format items list
        const itemsList = items.map((item, index) =>
            `${index + 1}. ${item.name} - PKR ${item.price.toLocaleString()}`
        ).join('%0a');

        const message = `Namaste Naina Jewellery,%0aI would like to inquire about:%0a${itemsList}%0a%0aTotal Estimate: PKR ${total.toLocaleString()}%0aIs this available?`;

        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed inset-y-0 right-0 w-full max-w-md bg-ivory shadow-2xl z-[70] border-l-4 border-gold-metallic flex flex-col"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-gold-metallic/20">
                            <h2 className="text-2xl font-serif text-emerald">Your Trousseau</h2>
                            <button onClick={toggleCart} className="text-emerald hover:text-gold-dark transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {items.length === 0 ? (
                                <div className="text-center text-charcoal/60 font-sans mt-20">
                                    <p>Your trousseau is empty.</p>
                                    <button onClick={toggleCart} className="mt-4 text-emerald font-serif hover:underline">
                                        Browse Collection
                                    </button>
                                </div>
                            ) : (
                                items.map((item, idx) => (
                                    <motion.div
                                        layout
                                        key={`${item.id}-${idx}`}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex gap-4 bg-white p-4 border border-gold-light/30 shadow-sm"
                                    >
                                        <div className="w-20 h-20 bg-gray-100 flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-serif text-emerald text-lg leading-tight mb-1">{item.name}</h3>
                                            <p className="text-gold-dark font-bold text-sm">PKR {item.price.toLocaleString()}</p>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-gray-400 hover:text-red-500 transition-colors self-start"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        <div className="p-6 bg-white border-t border-gold-metallic/20">
                            <div className="flex justify-between items-center mb-6">
                                <span className="font-sans text-charcoal/80">Total Estimate</span>
                                <span className="font-serif text-2xl text-emerald font-bold">PKR {total.toLocaleString()}</span>
                            </div>
                            <button
                                onClick={handleWhatsAppCheckout}
                                disabled={items.length === 0}
                                className="w-full flex items-center justify-center gap-2 py-4 bg-emerald text-ivory font-serif tracking-widest hover:bg-emerald-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span>INQUIRE ON WHATSAPP</span>
                                <ArrowRight size={18} />
                            </button>
                            <p className="text-xs text-center text-charcoal/50 mt-3 font-sans">
                                Speak directly with our detailed concierge.
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
