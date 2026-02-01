import { useEffect, useMemo, useState } from "react";
import type { product } from "../features/products/product.types";

type CartItem= {
    product : product;
    quantity: number;
}

const useCart = () => {

    const CART_STORAGE_KEY = "cart";
    const [cart, setCart] = useState<CartItem[]>(() => {
        const storedCart = localStorage.getItem(CART_STORAGE_KEY);
        return storedCart ? JSON.parse(storedCart) : [];
    });

    useEffect(() =>{
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    },[cart]);

    const addToCart = (Product: product ) => {
       setCart(prevCart => {
            const existingItem = prevCart.find(item => item.product.id === Product.id);
            if(existingItem) {
                return prevCart.map(item => 
                    item.product.id === Product.id 
                    ? { ...item, quantity: item.quantity + 1 } 
                    : item
                );
            }
            return [...prevCart, { product: Product, quantity: 1}];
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
    const clearCart = () => {
        setCart([]);
    }
    const total = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    }, [cart]);


  return { cart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, total}
}

export default useCart