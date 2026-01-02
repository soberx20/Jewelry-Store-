"use client";

import { motion } from 'framer-motion';

export default function Legacy() {
    return (
        <section className="py-24 bg-ivory text-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src="/logo-mark.png"
                        alt="NAINA Emblem"
                        className="h-24 w-auto mx-auto mb-8 opacity-80"
                    />
                    <h2 className="text-4xl md:text-5xl font-serif text-maroon mb-6">Craftsmanship & Culture</h2>
                    <p className="text-lg md:text-xl font-sans text-charcoal/80 leading-relaxed max-w-3xl mx-auto">
                        At <span className="text-maroon font-serif font-bold">NAINA JEWELLERY</span>, we revive the lost art of South Asian craftsmanship.
                        Each piece tells a story of tradition, culture, and timeless beauty passed down through generations.
                    </p>
                    <div className="mt-12 flex justify-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-gold-metallic" />
                        <div className="w-2 h-2 rounded-full bg-gold-metallic" />
                        <div className="w-2 h-2 rounded-full bg-gold-metallic" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
