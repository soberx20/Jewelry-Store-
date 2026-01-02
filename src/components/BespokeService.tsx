"use client";

import { motion } from 'framer-motion';

export default function BespokeService() {
    return (
        <section className="py-32 bg-emerald text-ivory relative overflow-hidden">
            {/* Background Pattern Overlay */}
            <div className="absolute inset-0 opacity-5"
                style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2 mb-12 md:mb-0"
                >
                    <span className="text-gold-metallic tracking-widest text-sm font-sans uppercase mb-4 block">Bespoke Service</span>
                    <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight">
                        The <span className="text-gold-light italic">Bridal</span> <br /> Trousseau
                    </h2>
                    <div className="h-0.5 w-32 bg-gradient-to-r from-gold-metallic to-transparent mb-8" />
                    <h3 className="text-2xl font-serif text-ivory mb-4">Customized for Your Big Day.</h3>
                    <p className="text-ivory/80 font-sans text-lg max-w-md leading-relaxed">
                        Every bride is unique. Book a consultation with our stylists to curate your complete wedding look, from the Matha Patti to the Payal.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2 flex justify-center md:justify-end"
                >
                    <div className="p-8 border border-gold-metallic/30 bg-emerald-dark/50 backdrop-blur-sm text-center max-w-md w-full">
                        <h4 className="text-3xl font-serif text-gold-light mb-6">Book an Appointment</h4>
                        <p className="text-ivory/70 mb-8 font-sans">
                            Experience the royal treatment at our atelier.
                        </p>
                        <button className="w-full py-4 bg-gold-metallic text-emerald font-bold tracking-widest hover:bg-gold-light transition-colors duration-300 font-serif">
                            BOOK BRIDAL CONSULTATION
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
