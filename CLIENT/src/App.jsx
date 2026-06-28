import React from "react";
import { Routes, Route } from "react-router-dom";

import Register from "./Pages/Register";
import Login from "./Pages/Login";
import Dashboard from "./user/Dashboard";

import AuthenticRoutes from "./Sequrity/AuthenticRoutes";
import PublicRoutes from "./Sequrity/PublicRoutes";
import NotFound from "./Pages/NotFound";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/register"
        element={
          <PublicRoutes>
            <Register />
          </PublicRoutes>
        }
      />

      <Route
        path="/login"
        element={
          <PublicRoutes>
            <Login />
          </PublicRoutes>
        }
      />

      {/* Protected Route */}
      <Route
        path="/u"
        element={
          <AuthenticRoutes>
            <Dashboard />
          </AuthenticRoutes>
        }
      />

      {/* Default route */}
      <Route
        path="/*"
        element={
            <NotFound />
        }
      />
    </Routes>
  );
}

export default App;