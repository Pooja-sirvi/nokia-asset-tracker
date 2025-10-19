import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import NokiaLogo from "../logo.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated, isAdmin } = useAuth();

  // Clear any error state on mount
  useEffect(() => {
    setError("");
  }, []);

  // Redirect if already authenticated - with localStorage verification
  useEffect(() => {
    // Only redirect if both context and localStorage agree the user is authenticated
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (isAuthenticated && token && storedUser) {
      navigate(isAdmin ? "/admin" : "/teamassetmanager");
    }
  }, [isAuthenticated, isAdmin, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(email, password);

      if (result.success) {
        // Navigate based on user role
        const userRole = result.data.user.role;
        if (userRole === "admin") {
          navigate("/admin");
        } else if (userRole === "manager") {
          navigate("/teamassetmanager");
        }
      } else {
        setError(result.message || "Invalid login credentials");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500 p-6 relative overflow-hidden">
      {/* Decorative Blur Elements with Blob Animation */}
      <div className="absolute top-[-100px] left-[-100px] w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob [animation-delay:-2s]"></div>

      {/* Main Content Container with Pop-up Animation */}
      <div className="relative z-10 text-center mb-12 animate-fadeInUp">
        {/* 2. REPLACE THE TEXT DIV WITH THE IMG TAG */}
        <img
          src={NokiaLogo}
          alt="Nokia Official Logo"
          // Adjust 'w-40' if the size isn't right for your image
          className="mx-auto mb-4 w-40 h-auto drop-shadow-lg"
        />

        <h1 className="text-5xl font-extrabold text-white tracking-wide drop-shadow-lg">
          Laptop Asset Management Tool
        </h1>
        <p className="text-white text-xl mt-2 font-light">
          Manage assets efficiently.
        </p>
      </div>

      {/* Login Card with Zoom-in Animation */}
      <div className="relative z-10 bg-white bg-opacity-10 p-10 rounded-3xl shadow-2xl backdrop-blur-xl w-[450px] text-white border border-white border-opacity-20 transform transition-all duration-500 hover:scale-105 animate-zoomIn [animation-delay:0.3s]">
        {/* Subtitle */}
        <h2 className="text-center text-2xl font-semibold mb-6 text-gray-100">
          Sign In
        </h2>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-500 bg-opacity-80 rounded-lg text-white text-sm text-center">
            {error}
          </div>
        )}

        <form className="flex flex-col gap-5" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="bg-white bg-opacity-20 rounded-lg p-4 text-white placeholder-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:bg-opacity-30 transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="bg-white bg-opacity-20 rounded-lg p-4 text-white placeholder-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:bg-opacity-30 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-white bg-opacity-90 text-blue-800 font-bold rounded-lg p-4 mt-2 hover:bg-opacity-100 transition duration-300 shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
