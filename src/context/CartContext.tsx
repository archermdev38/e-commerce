import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { product } from "../features/products/product.types";

type CartItem = {
    product: product;
    quantity: number;
}

type CartContextType = {
    cart: CartItem[];
    addToCart: (product: product) => void;
    removeFromCart: (productId: number) => void;
    increaseQuantity: (productId: number) => void;
    decreaseQuantity: (productId: number) => void;
    total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const CART_STORAGE_KEY = "cart";
    const [cart, setCart] = useState<CartItem[]>(() => {
        const storedCart = localStorage.getItem(CART_STORAGE_KEY);
        return storedCart ? JSON.parse(storedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }, [cart]);

    const addToCart = (Product: product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.product.id === Product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.product.id === Product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { product: Product, quantity: 1 }];
        });
    }

    const removeFromCart = (productId: number) => {
        setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
    }

    const increaseQuantity = (productId: number) => {
        setCart(prev => prev.map(item =>
            item.product.id === productId
                ? { ...item, quantity: item.quantity + 1 } : item
        ));
    }

    const decreaseQuantity = (productId: number) => {
        setCart(prev => prev.map(item =>
            item.product.id === productId && item.quantity > 1
                ? { ...item, quantity: item.quantity - 1 } : item
        ));
    }

    const total = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    }, [cart]);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, total }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
