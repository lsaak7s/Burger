/* eslint-disable react-refresh/only-export-components */
import { useContext, createContext, useEffect, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartProduct, setCartProduct] = useState();
  const addProductinCart = (products) => {
    console.log(products);
  };

  const clearCart = () => {};

  const deleteProductinCart = (product) => {};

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
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCard precisa ser usado dentro de um CartProvider');
  }
  return context;
};
