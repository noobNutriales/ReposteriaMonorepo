import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import toast from 'react-hot-toast';
import { Product } from '@/types';

export interface CartItem extends Product {
    cartItemId: string; // ID único para diferenciar el mismo producto con distintas notas
    exclusions?: string; // El texto de las exclusiones
}

interface CartStore {
    items: CartItem[];
    addItem: (data: Omit<CartItem, 'cartItemId'>) => void;
    removeItem: (cartItemId: string) => void;
    updateExclusions: (cartItemId: string, exclusions: string) => void; // Clave para el textarea
    removeAll: () => void;
}

const useCart = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (data) => {
                const currentItems = get().items;
                // Generamos un id único basado en el producto 
                const cartItemId = `${data.id}-${Date.now()}`;

                set({ items: [...get().items, { ...data, cartItemId, exclusions: data.exclusions || "" }] });
                toast.success("Producto añadido al carrito.");
            },
            removeItem: (cartItemId: string) => {
                set({ items: get().items.filter((item) => item.cartItemId !== cartItemId) });
                toast.success("Producto eliminado del carrito.");
            },
            updateExclusions: (cartItemId: string, exclusions: string) => {
                set({
                    items: get().items.map((item) =>
                        item.cartItemId === cartItemId ? { ...item, exclusions } : item
                    ),
                });
            },
            removeAll: () => {
                set({ items: [] });
                toast.success("Carrito vaciado.");
            },
        }),
        {
            name: 'cart-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);

export default useCart;