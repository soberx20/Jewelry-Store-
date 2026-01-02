import { create } from 'zustand';

export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    description: string;
}

interface CartStore {
    items: Product[];
    isOpen: boolean;
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    toggleCart: () => void;
    clearCart: () => void;
}

export const useCart = create<CartStore>((set) => ({
    items: [],
    isOpen: false,
    addToCart: (product) => set((state) => ({
        items: [...state.items, product],
        isOpen: true
    })),
    removeFromCart: (productId) => set((state) => ({
        items: state.items.filter(item => item.id !== productId)
    })),
    toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
    clearCart: () => set({ items: [] }),
}));
