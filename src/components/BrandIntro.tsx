"use client";

import { motion } from 'framer-motion';

export default function BrandIntro() {
    return (
        <section className="py-20 bg-ivory text-center relative overflow-hidden">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#580816 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}
            />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-maroon font-sans tracking-widest text-sm uppercase mb-3 block">Welcome to the World of Naina</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-8 leading-tight">
                        Where <span className="text-gold-dark italic">Heritage</span> Meets <br /> Contemporary  <span className="text-maroon">Elegance</span>
                    </h2>
                    <div className="h-1 w-16 bg-gold-metallic mx-auto mb-8" />

                    <p className="text-lg font-sans text-charcoal/80 leading-relaxed mb-6">
                        Naina Jewellery is more than a brand; it is a custodian of the rich South Asian jewelry-making tradition.
                        Born from a passion to revive the royal splendour of the Mughal and Rajput eras, we curate pieces that are not just accessories, but heirlooms.
                    </p>
                    <p className="text-lg font-sans text-charcoal/80 leading-relaxed">
                        From the intricate setting of Kundan to the raw beauty of Polki, each piece in our collection is selected
                        for the modern woman who carries her roots with pride.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
