"use client";

import { motion } from 'framer-motion';
import { useCart } from '../store/useCart';

const products = [
    {
        id: '1',
        name: "The Maharani Kundan Set",
        price: 125000,
        badge: "Best Seller",
        description: "Uncut glass stones set in gold foil, inspired by Mughal courts.",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: '2',
        name: "Temple Gold Choker",
        price: 85000,
        badge: "",
        description: "Intricate carvings of deities and floral motifs in matte gold finish.",
        image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: '3',
        name: "Polki Diamond Jhumkas",
        price: 45000,
        badge: "Trending",
        description: "Traditional bell-shaped earrings with raw uncut diamonds and pearl drops.",
        image: "https://images.unsplash.com/photo-1633810682223-3896c4695842?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: '4',
        name: "Ruby Emerald Bangles",
        price: 32000,
        badge: "",
        description: "Gold-plated Kadas encrusted with deep red rubies and emerald greens.",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: '5',
        name: "Bridal Nath",
        price: 12500,
        badge: "",
        description: "A delicate bridal nose ring with a pearl chain, essential for the big day.",
        image: "https://images.unsplash.com/photo-1605286419736-22a00e0085bd?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: '6',
        name: "Heirloom Matha Patti",
        price: 28000,
        badge: "",
        description: "A regal headpiece to frame the face in antique gold.",
        image: "https://images.unsplash.com/photo-1549419163-718817cb25eb?auto=format&fit=crop&q=80&w=800"
    }
];

export default function ProductGrid() {
    const addToCart = useCart((state) => state.addToCart);

    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-ivory">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif text-emerald mb-4">The Royal Treasury</h2>
                    <div className="h-1 w-24 bg-gold-metallic mx-auto mb-6" />
                    <p className="text-charcoal/80 font-sans max-w-2xl mx-auto">
                        Discover our curated collection of timeless masterpieces.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="group relative bg-white border border-gold-light/30 p-4 hover:shadow-2xl hover:shadow-gold/10 transition-shadow duration-500"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden mb-6 border border-gold-metallic/10">
                                {/* Gold Gradient Border Effect on Hover */}
                                <div className="absolute inset-0 z-10 border-2 border-transparent group-hover:border-gold-metallic/50 transition-colors duration-500 pointer-events-none" />

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                                />

                                {product.badge && (
                                    <span className="absolute top-4 left-4 z-20 bg-ruby text-gold-light text-xs font-serif tracking-widest px-3 py-1 uppercase">
                                        {product.badge}
                                    </span>
                                )}

                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="bg-ivory text-maroon font-serif px-6 py-3 tracking-widest hover:bg-gold-light transition-colors duration-300 transform translate-y-4 group-hover:translate-y-0 duration-500"
                                    >
                                        ADD TO TROUSSEAU
                                    </button>
                                </div>
                            </div>

                            <div className="text-center">
                                <h3 className="text-xl font-serif text-maroon mb-2 font-bold tracking-wide">{product.name}</h3>
                                <p className="text-sm text-charcoal/70 font-sans mb-3 line-clamp-2 min-h-[40px] px-2">{product.description}</p>
                                <p className="text-lg font-serif text-gold-dark font-bold">PKR {product.price.toLocaleString()}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
