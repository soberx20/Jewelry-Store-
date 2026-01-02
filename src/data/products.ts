export interface Product {
    id: string;
    name: string;
    price: number;
    badge?: string;
    description: string;
    color: string; // CSS gradient or color class for placeholder
}

export const products: Product[] = [
    {
        id: "van-gogh",
        name: "The Van Gogh Tribute",
        price: 4000,
        badge: "Premium Art",
        description: "Swirling stars and cypress trees hand-painted in impressionist strokes.",
        color: "bg-gradient-to-br from-blue-800 via-yellow-400 to-blue-900",
    },
    {
        id: "cosmic-voyager",
        name: "Cosmic Voyager",
        price: 4000,
        badge: "Premium Art",
        description: "Deep nebulas, sparkling stars, and cosmic dust in violet hues.",
        color: "bg-gradient-to-br from-purple-900 via-fuchsia-600 to-black",
    },
    {
        id: "urban-graffiti",
        name: "Urban Graffiti",
        price: 4000,
        badge: "Premium Art",
        description: "Bold tags, splash effects, and vibrant neon street style.",
        color: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-cyan-500",
    },
    {
        id: "sakura-bloom",
        name: "Sakura Bloom",
        price: 3500,
        description: "Delicate cherry blossoms drifting on a soft pink breeze.",
        color: "bg-gradient-to-b from-pink-100 to-pink-300",
    },
    {
        id: "ocean-sunset",
        name: "Ocean Sunset",
        price: 3500,
        description: "A gradient of warm oranges fading into deep ocean blues.",
        color: "bg-gradient-to-b from-orange-400 to-blue-600",
    },
    {
        id: "tribal-spirit",
        name: "Tribal Spirit",
        price: 3500,
        description: "Intricate boho geometry with earth tones and Aztec patterns.",
        color: "bg-gradient-to-tr from-amber-700 to-orange-200",
    },
    {
        id: "minimalist-mountain",
        name: "Minimalist Mountain",
        price: 3000,
        description: "Serene mountain peaks in monochrome fog. Simple and sharp.",
        color: "bg-gradient-to-b from-gray-200 to-gray-800",
    },
    {
        id: "tie-dye-dream",
        name: "Tie-Dye Dream",
        price: 3000,
        description: "Cloud-like blue and white washes for a relaxed summer vibe.",
        color: "bg-gradient-to-br from-blue-200 via-white to-blue-300",
    },
    {
        id: "retro-color-block",
        name: "Retro Color Block",
        price: 3000,
        description: "90s nostalgia with bold blocks of primary colors.",
        color: "bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500",
    },
    {
        id: "abstract-splash",
        name: "Abstract Splash",
        price: 3000,
        description: "Modern art chaos. Randomized splashes of paint.",
        color: "bg-gradient-to-tr from-green-400 via-purple-400 to-red-400",
    },
];
