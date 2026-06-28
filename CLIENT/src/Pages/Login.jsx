import React, { useState } from "react";
import { loginUser } from "../api/authApi";
import { useDispatch } from "react-redux";
import { reduxLogin } from "../Redux/features/authSlice";
import { Navigate } from "react-router-dom";

function Login() {
  const dispatch = useDispatch();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [data, setData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await loginUser(user);

      console.log("Full Response:", res);

      const responseData = res.data;

      setData(responseData);
      dispatch(reduxLogin(responseData.data));
      setMessage(responseData.message);


      // Clear form after successful login
      setUser({
        email: "",
        password: "",
      });
<Navigate to="/u"></Navigate>
    } catch (error) {
      console.log(error);

      setMessage(
        error.response?.data?.message || "❌ Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "320px", margin: "50px auto" }}>
      <h2>Login</h2>

      <input
        type="email"
        name="email"
        placeholder="Enter email"
        value={user.email}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Enter password"
        value={user.password}
        onChange={handleChange}
      />
      <br />
      <br />

      <button onClick={handleLogin} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <p>{message}</p>

      {/* Show logged-in user details */}
      {data?.data && (
        <div style={{ marginTop: "20px" }}>
          <h3>User Details</h3>
          <p>
            <strong>Name:</strong> {data.data.name}
          </p>
          <p>
            <strong>Email:</strong> {data.data.email}
          </p>
        </div>
      )}
    </div>
  );
}

export default Login;