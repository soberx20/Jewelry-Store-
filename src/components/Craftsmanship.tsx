"use client";

import { motion } from 'framer-motion';
import { Hammer, Gem, Palette } from 'lucide-react';

export default function Craftsmanship() {
    return (
        <section className="py-24 bg-ivory">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2"
                >
                    <img
                        src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=2670&auto=format&fit=crop"
                        alt="Antique jewellery making tools and gold"
                        className="w-full h-auto rounded-sm shadow-xl border-4 border-double border-gold-metallic/30"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2"
                >
                    <span className="text-emerald font-sans tracking-widest text-sm uppercase mb-2 block">Handmade with Love</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">The Art of Making</h2>
                    <p className="text-lg text-charcoal/80 font-sans mb-10 leading-relaxed">
                        Our jewelry is not mass-produced. Each piece is meticulously handcrafted by skilled karigars (artisans)
                        who have inherited their skills from their forefathers.
                    </p>

                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="bg-emerald/10 p-3 rounded-full h-fit text-emerald"><Palette size={24} /></div>
                            <div>
                                <h4 className="font-serif text-xl text-emerald mb-1">Design & Sketch</h4>
                                <p className="text-charcoal/70 text-sm">Every piece begins as an intricate hand-drawn sketch, detailing every curve and stone.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-emerald/10 p-3 rounded-full h-fit text-emerald"><Hammer size={24} /></div>
                            <div>
                                <h4 className="font-serif text-xl text-emerald mb-1">Moulding & Setting</h4>
                                <p className="text-charcoal/70 text-sm">Gold is melted and moulded, and stones are set using traditional lac techniques.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-emerald/10 p-3 rounded-full h-fit text-emerald"><Gem size={24} /></div>
                            <div>
                                <h4 className="font-serif text-xl text-emerald mb-1">Polishing & Quality</h4>
                                <p className="text-charcoal/70 text-sm">A final polish reveals the brilliant shine, followed by a rigorous quality check.</p>
                            </div>
                        </div>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
