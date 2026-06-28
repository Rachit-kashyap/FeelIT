import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function AuthenticRoutes({ children }) {
  const isLogin = useSelector((state) => state.auth.isLogin);

  return isLogin ? children : <Navigate to="/login" />;
}

export default AuthenticRoutes;