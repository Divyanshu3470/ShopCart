import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { redirect, useNavigate } from "react-router-dom";

const Login = () => {
    const { login } = useContext(ShopContext);
    const navigate = useNavigate();

    const handleLogin = () => {
        login();
        alert("Logged in successfully!");
        navigate("/");
    };

    return (
        <div className="min-h-screen flex justify-center items-center">
            <button onClick={handleLogin} className="bg-black text-white px-8 py-3 rounded" >
                Login as Guest
            </button>
        </div>
    );
};

export default Login;