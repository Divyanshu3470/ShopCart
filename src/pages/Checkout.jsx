import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
    const navigate = useNavigate();

    const {
        cartItem,
        setCartItem,
        products,
        deliveryFee,
        getCartTotal,
        isLoggedIn,
    } = useContext(ShopContext);

    const [paymentMethod, setPaymentMethod] = useState("cod");

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: "",
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const onSubmitHandler = (e) => {
        e.preventDefault();
        console.log("isLoggedIn =", isLoggedIn);
        if (!isLoggedIn) {
            alert("Login required! Please login first.");
            navigate("/login");
            return;
        }


        alert("Order Placed Successfully!");

        setCartItem({});
        localStorage.removeItem("cart");

        navigate("/");
    };

    return (
        <form
            onSubmit={onSubmitHandler}
            className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 py-10 px-5"
        >
            {/* Left Side */}
            <div className="flex-1">

                <h2 className="text-3xl font-bold mb-6">
                    Delivery Information
                </h2>

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        placeholder="First Name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={onChangeHandler}
                        className="border p-3 rounded"
                        required
                    />

                    <input
                        type="text"
                        placeholder="Last Name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={onChangeHandler}
                        className="border p-3 rounded"
                        required
                    />

                </div>

                <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={onChangeHandler}
                    className="border p-3 rounded w-full mt-4"
                    required
                />

                <input
                    type="text"
                    placeholder="Street"
                    name="street"
                    value={formData.street}
                    onChange={onChangeHandler}
                    className="border p-3 rounded w-full mt-4"
                    required
                />

                <div className="grid grid-cols-2 gap-4 mt-4">

                    <input
                        type="text"
                        placeholder="City"
                        name="city"
                        value={formData.city}
                        onChange={onChangeHandler}
                        className="border p-3 rounded"
                        required
                    />

                    <input
                        type="text"
                        placeholder="State"
                        name="state"
                        value={formData.state}
                        onChange={onChangeHandler}
                        className="border p-3 rounded"
                        required
                    />

                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">

                    <input
                        type="text"
                        placeholder="Zip Code"
                        name="zipcode"
                        value={formData.zipcode}
                        onChange={onChangeHandler}
                        className="border p-3 rounded"
                        required
                    />

                    <input
                        type="text"
                        placeholder="Country"
                        name="country"
                        value={formData.country}
                        onChange={onChangeHandler}
                        className="border p-3 rounded"
                        required
                    />

                </div>

                <input
                    type="text"
                    placeholder="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={onChangeHandler}
                    className="border p-3 rounded w-full mt-4"
                    required
                />

            </div>

            <div className="w-full lg:w-96">

                <div className="border rounded-lg p-6 shadow">

                    <h2 className="text-2xl font-bold mb-5">
                        Order Summary
                    </h2>

                    <div className="flex justify-between mb-3">
                        <span>Subtotal</span>

                        <span>${getCartTotal().toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between mb-3">
                        <span>Delivery Fee</span>

                        <span>${deliveryFee}</span>
                    </div>

                    <hr />

                    <div className="flex justify-between mt-3 text-xl font-bold">
                        <span>Total</span>

                        <span>
                            ${(getCartTotal() + deliveryFee).toFixed(2)}
                        </span>
                    </div>

                </div>

                <div className="border rounded-lg p-6 mt-6 shadow">

                    <h2 className="text-xl font-bold mb-4">
                        Payment Method
                    </h2>

                    <label className="flex items-center gap-3 mb-3 cursor-pointer">
                        <input
                            type="radio"
                            checked={paymentMethod === "cod"}
                            onChange={() => setPaymentMethod("cod")}
                        />

                        Cash on Delivery
                    </label>

                    <label className="flex items-center gap-3 mb-3 cursor-pointer">
                        <input
                            type="radio"
                            checked={paymentMethod === "card"}
                            onChange={() => setPaymentMethod("card")}
                        />

                        Credit / Debit Card
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="radio"
                            checked={paymentMethod === "upi"}
                            onChange={() => setPaymentMethod("upi")}
                        />

                        UPI
                    </label>

                </div>

                <button
                    type="submit"
                    className="w-full mt-6 bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition"
                >
                    PLACE ORDER
                </button>

            </div>
        </form>
    );
};

export default PlaceOrder;