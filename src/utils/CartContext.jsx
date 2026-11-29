import { useEffect, useMemo, useState } from "react";
import { CartContext, readSavedCart, saveCart } from "./cartStore";

function getUnitPrice(item) {
  const price = Number(item?.price ?? item?.defaultPrice ?? 0);
  return Number.isFinite(price) ? price : 0;
}

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(readSavedCart);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const addToCart = (product) => {
    if (!product || product.id == null) return;

    setItems((prevItems) => {
      const isItemInCart = prevItems.some((item) => item.id === product.id);
      if (isItemInCart) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, type) => {
    setItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id !== id) return item;
          const newQty = item.quantity + (type === "increment" ? 1 : -1);
          // Zero quantity means the item is removed, as in a real cart.
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        })
        .filter(Boolean),
    );
  };

  const clearCart = () => setItems([]);

  const value = useMemo(() => {
    const totalItems = items.reduce((acc, curr) => acc + curr.quantity, 0);
    const totalPrice = items.reduce(
      (acc, curr) => acc + (getUnitPrice(curr) / 100) * curr.quantity,
      0,
    );
    return {
      items,
      totalItems,
      totalPrice,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
