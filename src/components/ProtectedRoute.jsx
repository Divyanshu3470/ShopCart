import { useContext, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useContext(ShopContext);

  console.log("isLoggedIn:", isLoggedIn);

  if (!isLoggedIn) {
    alert("Please login first!");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;