// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Number from "./pages/Number.jsx";
import News from "./pages/News.jsx";
import Settings from "./pages/Settings.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./i18n";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Default: login sahifaga yo‘naltirish */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Auth sahifalar */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected sahifalar */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Navbar />
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <Navbar />
                <About />
              </ProtectedRoute>
            }
          />
          <Route
            path="/number"
            element={
              <ProtectedRoute>
                <Navbar />
                <Number />
              </ProtectedRoute>
            }
          />
          <Route
            path="/news"
            element={
              <ProtectedRoute>
                <Navbar />
                <News />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Navbar />
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* Not found sahifa uchun fallback */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>

      {/* Global toast notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </AuthProvider>
  );
}

export default App;
