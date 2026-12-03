import React, { createContext, useContext, useState, useEffect } from 'react'


const CartContext = createContext();
  
export function CartProvider({children}) {

    const [cart,setCart] = useState(() => {
        const stored = localStorage.getItem("cart");
        return stored ? JSON.parse(stored) : []
    });

    //To Persite data to localstorage
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    // To Add Items To Cart
    const addItem = (item) => {
        setCart((prev) => {
            const existing = prev.find((p) => p.id === item.id);
            if (existing) {
                return prev.map((p) =>
                    p.id === item.id ? { ...p, qty: p.qty + 1 } : p
                );
            }
            return [...prev, {...item, qty: 1}];
        });
    };


    // To Increase  Value of item in cart
    const increment = (id) => {
        setCart((prev)  =>
            prev.map((p) => (p.id === id ? {...p, qty: p.qty + 1 } : p))
        );
    };

    // To Increase  Value if 0 remove from cart
      const decrement = (id) => {
        setCart(
            (prev) =>
             prev.map((p) => (p.id === id ? {...p, qty: p.qty - 1 } : p))
            .filter((p) => p.qty > 0 ) // remove the item if qty = 0   
        );
      };

      //  To remove item Immediately
      const removeItem = (id) => {
        setCart((prev) => prev.filter((p) => p.id !== id));
      };

      //  To Clear Cart
      const clearCart = () => setCart([]);

      //   Helper Function
    const parsePrice = (price) => {
        if (typeof price === "number" && isFinite(price)) return price;
        if (!price) return 0;
        //  Convert to string and strip currency symbols, spaces, and letter
        //  Keep digits, minus and dot. rremove commas
        let s = String(price).trim();
        //  remove all characters except digits, dot, minus
        s = s.replace(/[^0-9.-]/g, "");
        //  if multiple dots, keep first dot only
        const parts = s.split(".");
        if (parts.length > 2) {
            const first = parts.shift();
            s = first + parts.join("");
        }
        const n = parseFloat(s);
        return  Number.isFinite(n) ? n:0;
    }; //check the numberis right correct for sun or not 

    //  Totals
    const totalItems = cart.reduce((sum, p) => sum + (p.qty || 0), 0);
    const totalPrice = cart.reduce(
        (sum, p) => sum + (p.qty || 0) * parsePrice(p.price),
        0
    );
  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        increment,
        decrement,
        removeItem,
        clearCart,
        totalItems,
        totalPrice,
      }}
    > 
        {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext);