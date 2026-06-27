import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Product = () => {
  const { productId } = useParams();
  const { products, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState("");

  useEffect(() => {
    if (products.length > 0) {
      const product = products.find(
        (item) => item.id === Number(productId)
      );

      if (product) {
        setProductData(product);
        setImage(product.images[0]);
      }
    }
  }, [productId, products]);

  if (!productData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-xl font-semibold">Product Not Found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <div className="mb-4">
            <img
              src={image}
              alt={productData.title}
              className="w-full rounded-lg border"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto">
            {productData.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt=""
                onClick={() => setImage(img)}
                className={`w-20 h-20 object-cover rounded border cursor-pointer ${
                  image === img ? "border-black" : "border-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            {productData.title}
          </h1>

          <p className="text-2xl text-green-600 font-semibold mt-4">
            ${productData.price}
          </p>

          <p className="text-gray-600 mt-6">
            {productData.description}
          </p>

          <div className="mt-6 space-y-2">
            <p>
              <strong>Category:</strong> {productData.category}
            </p>

            <p>
              <strong>Brand:</strong> {productData.brand}
            </p>

            <p>
              <strong>Rating:</strong> ⭐ {productData.rating}
            </p>

            <p>
              <strong>Stock:</strong> {productData.stock}
            </p>
          </div>

          <button onClick={() => addToCart(productData.id)} className="mt-8 bg-black text-white px-8 py-3 rounded hover:bg-gray-800">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;