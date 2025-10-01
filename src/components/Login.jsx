// src/components/Login.jsx
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const errorMessageFromCode = (code) => {
    switch (code) {
      case "auth/user-not-found":
        return "Bunday email bilan foydalanuvchi topilmadi.";
      case "auth/wrong-password":
        return "Parol noto'g'ri.";
      case "auth/too-many-requests":
        return "Ko'p urinishlar. Iltimos keyinroq urinib ko'ring.";
      default:
        return "Xatolik yuz berdi: " + code;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Tizimga muvaffaqiyatli kirdingiz!");
      setEmail("");
      setPassword("");
      // login muvaffaqiyatli bo‘lsa, mavjud sahifaga yo‘naltiramiz
      navigate("/home");
    } catch (err) {
      const msg = errorMessageFromCode(err.code || err.message);
      toast.error(msg);
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-green-900">
      <div className="w-full max-w-md bg-black/40 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-gray-700">
        <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-green-600 text-transparent bg-clip-text">
          Kirish
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-green-500 outline-none"
          />
          <input
            type="password"
            required
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-green-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 rounded-lg bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white font-semibold shadow-md transition duration-200"
          >
            {loading ? "Tekshirilmoqda..." : "Kirish"}
          </button>
        </form>
        <p className="mt-4 text-gray-400 text-sm text-center">
          Hisobingiz yo‘qmi?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-green-400 hover:underline cursor-pointer"
          >
            Ro‘yxatdan o‘tish
          </span>
        </p>
      </div>
    </div>
  );
}
