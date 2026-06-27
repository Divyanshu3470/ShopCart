import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";

const Cart = () => {
  const { products, cartItem, updateQuantity, currency, navigate} = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];

    for (const itemId in cartItem) {
      if (cartItem[itemId] > 0) {
        const product = products.find(
          (item) => item.id === Number(itemId)
        );

        if (product) {
          tempData.push({
            ...product,
            quantity: cartItem[itemId],
          });
        }
      }
    }

    setCartData(tempData);
  }, [cartItem, products]);

  const total = cartData.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      {cartData.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some products to continue shopping.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-6">

            {cartData.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center justify-between border rounded-xl p-4 shadow-sm"
              >
                <div className="flex gap-5 items-center">

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-28 h-28 object-cover rounded-lg"
                  />

                  <div>

                    <h2 className="text-xl font-semibold">
                      {item.title}
                    </h2>

                    <p className="text-gray-500 mt-2">
                      {item.description.substring(0, 70)}...
                    </p>

                    <p className="text-lg font-bold mt-3">
                      {currency}
                      {item.price}
                    </p>

                  </div>
                </div>

                <div className="flex items-center gap-4 mt-5 md:mt-0">

                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(
                        item.id,
                        Number(e.target.value)
                      )
                    }
                    className="w-20 border rounded-lg px-3 py-2 text-center"
                  />

                  <button
                    onClick={() =>
                      updateQuantity(item.id, 0)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}

          </div>

          <div className="mt-10 border rounded-xl p-6 bg-gray-50">

            <div className="flex justify-between text-xl font-semibold">
              <span>Total</span>

              <span>
                {currency}
                {total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>

          </div>
        </>
      )}
    </div>
  );
};

export default Cart;