import { useContext, createContext, useEffect, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartProduct, setCartProduct] = useState;
  const addProductinCart = (productId) => {};

  const clearCart = (productId) => {};

  const deleteProductinCart = (productId) => {};

  const increaseProductinCart = (productId) => {};

  const decreaseProductinCart = (productId) => {};

  return (
    <CartContext.Provider
      value={{
        cartProduct,
        addProductinCart,
        clearCart,
        deleteProductinCart,
        increaseProductinCart,
        decreaseProductinCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCard = () => {
  const context = useContext(useContext);

  if (!context) {
    throw new Error('user must be a valid context');
  }
  return context;
};
