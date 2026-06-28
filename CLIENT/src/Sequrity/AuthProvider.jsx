import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { reduxLogin, reduxLogout } from "../Redux/features/authSlice";
import { getMe } from "../api/authApi";

export default function AuthProvider({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await getMe();
        dispatch(reduxLogin(res.data.data));
      } catch {
        dispatch(reduxLogout());
      }
    };

    checkAuth();
  }, []);

  return children;
}