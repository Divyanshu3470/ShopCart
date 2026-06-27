import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { ShopContext } from "../context/ShopContext";

function Navbar() {
  const [visible, setVisible] = useState(false);
  const {getCartCount} = useContext(ShopContext)

  return (
    <nav className="w-full shadow-2xl bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-3xl font-bold tracking-wide">
          SHOPCART
        </h1>

        <ul className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
          <NavLink to="/" className={({ isActive }) => `hover:text-black ${ isActive ? "border-b-2 border-black pb-1" : "" }` }>
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `hover:text-black ${
                isActive ? "border-b-2 border-black pb-1" : ""
              }`
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `hover:text-black ${
                isActive ? "border-b-2 border-black pb-1" : ""
              }`
            }
          >
            Contact
          </NavLink>
        </ul>

        <div className="flex items-center gap-6">

          <NavLink to="/login">
            <FaUserCircle className="text-2xl cursor-pointer hover:text-gray-600" />
          </NavLink>

          <NavLink to="/cart" className="relative">
            <FaShoppingCart className="text-2xl cursor-pointer hover:text-gray-600" />

            
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {getCartCount()}
            </span>
          </NavLink>

          
          <button
            className="md:hidden"
            onClick={() => setVisible(true)}
          >
            <HiMenuAlt3 className="text-3xl" />
          </button>
        </div>
      </div>

      
      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-lg transition-all duration-300 ${
          visible ? "w-64" : "w-0 overflow-hidden"
        }`}
      >
        <div className="flex justify-end p-4">
          <HiX
            className="text-3xl cursor-pointer"
            onClick={() => setVisible(false)}
          />
        </div>

        <div className="flex flex-col text-lg">

          <NavLink
            onClick={() => setVisible(false)}
            className="px-6 py-4 hover:bg-gray-100"
            to="/"
          >
            Home
          </NavLink>

          <NavLink
            onClick={() => setVisible(false)}
            className="px-6 py-4 hover:bg-gray-100"
            to="/shop"
          >
            Shop
          </NavLink>

          <NavLink
            onClick={() => setVisible(false)}
            className="px-6 py-4 hover:bg-gray-100"
            to="/contact"
          >
            Contact
          </NavLink>

          <NavLink
            onClick={() => setVisible(false)}
            className="px-6 py-4 hover:bg-gray-100"
            to="/cart"
          >
            Cart
          </NavLink>

          <NavLink
            onClick={() => setVisible(false)}
            className="px-6 py-4 hover:bg-gray-100"
            to="/login"
          >
            Login
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;