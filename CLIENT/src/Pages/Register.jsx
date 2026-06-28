import React, { useState } from "react";
import { registerUser } from "../api/authApi";

function Register() {
  const [user, setUser] = useState({
    name: "",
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

  const handleRegister = async () => {
    try {
      setLoading(true);
      setMessage("");

      // call API
      const res = await registerUser(user);

      console.log("Full Response:", res);

      // IMPORTANT: Axios data is inside res.data
      const responseData = res.data;

      setData(responseData);
      setMessage(responseData.message);

      // reset form
      setUser({
        name: "",
        email: "",
        password: "",
      });

    } catch (error) {
      console.log("Error:", error);

      setMessage(
        error.response?.data?.message || "❌ Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "320px", margin: "50px auto" }}>
      <h2>Register</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter name"
        value={user.name}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter email"
        value={user.email}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="password"
        name="password"
        placeholder="Enter password"
        value={user.password}
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={handleRegister} disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </button>

      <p>{message}</p>

      {/* Verification Link (SAFE) */}
      {data?.verificationLink && (
        <div style={{ marginTop: "10px" }}>
          <a
            href={data.verificationLink}
            target="_blank"
            rel="noreferrer"
          >
            Click here to verify your email
          </a>
        </div>
      )}
    </div>
  );
}

export default Register;