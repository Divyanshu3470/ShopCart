import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const [products, setProducts] = useState([])
  const [cartItem, setCartItem] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : {};
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return JSON.parse(localStorage.getItem("isLoggedIn")) || false;
  });
  const deliveryFee = 10;
  const navigate = useNavigate();
  const currency = "$";


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItem));
    localStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
  }, [cartItem, isLoggedIn]);

  const fetchAPI = async () => {
    try {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json()

      setProducts(data.products)
    } catch (error) {
      console.log(error)
    }
  }

  const login = () => {
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const addToCart = (itemId) => {
    setCartItem((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const getCartCount = () => {
    let total = 0;

    for (const id in cartItem) {
      total += cartItem[id];
    }

    return total;
  };

  const updateQuantity = (itemId, quantity) => {
    setCartItem((prev) => {
      const updatedCart = { ...prev };

      if (quantity <= 0) {
        delete updatedCart[itemId];
      } else {
        updatedCart[itemId] = quantity;
      }

      return updatedCart;
    });
  };

  const getCartTotal = () => {
    let total = 0;

    for (const itemId in cartItem) {
      const product = products.find(
        (item) => item.id === Number(itemId)
      );

      if (product) {
        total += product.price * cartItem[itemId];
      }
    }

    return total;
  };

  useEffect(() => {
    console.log(cartItem);
    getCartCount();
  }, [cartItem]);

  useEffect(() => {
    fetchAPI()
  }, []);

  const value = {
    products,
    deliveryFee,
    cartItem,
    addToCart,
    setCartItem,
    getCartCount,
    updateQuantity,
    getCartTotal,
    navigate,
    isLoggedIn,
    login,
    logout,
  }

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
