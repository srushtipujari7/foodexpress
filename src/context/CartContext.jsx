
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("foodexpress_cart") || "[]");
      return Array.isArray(savedCart)
        ? savedCart.filter((item) =>
            item && typeof item.id === "string" &&
            Number.isInteger(item.price) && item.price > 0 &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 && item.quantity <= 99
          )
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("foodexpress_cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cart]);

  function addToCart(food) {
    if (!food?.isAvailable) return;
    setCart((previousCart) => {
      const existingItem = previousCart.find((item) => item.id === food.id);
      if (existingItem) {
        return previousCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
            : item
        );
      }
      return [...previousCart, { ...food, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((previousCart) => previousCart.filter((item) => item.id !== id));
  }

  function increaseQuantity(id) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
          : item
      )
    );
  }

  function decreaseQuantity(id) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      ).filter((item) => item.quantity > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryCharge = subtotal === 0 || subtotal >= 500 ? 0 : 40;
  const totalAmount = subtotal + deliveryCharge;

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, increaseQuantity,
      decreaseQuantity, clearCart, cartCount,
      subtotal, deliveryCharge, totalAmount,
    }}>
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
