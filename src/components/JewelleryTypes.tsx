"use client";

import { motion } from 'framer-motion';

const types = [
    {
        title: "Kundan",
        description: "The oldest form of jewelry made and worn in India. Glass stones are set in highly refined gold foil, creating a mesmerizing play of light.",
        image: "https://images.unsplash.com/photo-1631023961502-c6d9a9f2ce8a?q=80&w=2670&auto=format&fit=crop",
        color: "bg-sapphire",
        hoverColor: "hover:bg-sapphire-dark"
    },
    {
        title: "Polki",
        description: "Featuring uncut, raw diamonds in their natural state. Polki jewelry exudes an earthy, old-world charm that is both raw and regal.",
        image: "https://images.unsplash.com/photo-1596956627613-2d1ae52a781d?q=80&w=2670&auto=format&fit=crop",
        color: "bg-emerald",
        hoverColor: "hover:bg-emerald-dark"
    },
    {
        title: "Temple",
        description: "Inspired by the architecture of South Indian temples. Think matte gold finishes, motifs of deities, peacocks, and lotuses.",
        image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?q=80&w=2670&auto=format&fit=crop",
        color: "bg-ruby",
        hoverColor: "hover:bg-ruby-dark"
    }
];

export default function JewelleryTypes() {
    return (
        <section className="py-24 bg-ivory text-charcoal">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif text-emerald mb-4">Our Artistry</h2>
                    <p className="text-charcoal/70 font-sans max-w-2xl mx-auto">
                        Discover the distinct styles that define our heritage collection.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {types.map((type, idx) => (
                        <motion.div
                            key={type.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.2 }}
                            className={`${type.color} border border-gold-metallic/20 p-6 ${type.hoverColor} transition-colors duration-300 group`}
                        >
                            <div className="h-64 overflow-hidden mb-6 border border-gold-metallic/10">
                                <img
                                    src={type.image}
                                    alt={type.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <h3 className="text-2xl font-serif text-gold-light mb-3">{type.title}</h3>
                            <p className="text-ivory/90 font-sans leading-relaxed text-sm">
                                {type.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
