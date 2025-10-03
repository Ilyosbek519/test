import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const errorMessageFromCode = (code) => {
    switch (code) {
      case "auth/email-already-in-use":
        return "Bu email allaqachon ro'yxatdan o'tgan.";
      case "auth/invalid-email":
        return "Email manzil noto'g'ri formatda.";
      case "auth/weak-password":
        return "Parol juda oddiy — kamida 6 belgidan tashkil topsin.";
      default:
        return "Xatolik yuz berdi: " + code;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      if (fullName.trim()) {
        await updateProfile(userCred.user, {
          displayName: fullName,
        });
      }

      toast.success("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
      setEmail("");
      setPassword("");
      setFullName("");
      navigate("/");
    } catch (err) {
      const msg = errorMessageFromCode(err.code || err.message);
      toast.error(msg);
      console.error("Signup error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      toast.success(`Xush kelibsiz, ${user.displayName || "Foydalanuvchi"}!`);
      navigate("/");
    } catch (err) {
      toast.error("Google orqali ro'yxatdan o'tishda xatolik: " + err.message);
      console.error("Google signup error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-blue-900">
      <div className="w-full max-w-md bg-black/40 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-gray-700">
        <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-blue-600 text-transparent bg-clip-text">
          Ro'yxatdan o'tish
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            required
            placeholder="Ism Familiya"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="password"
            required
            placeholder="Parol (kamida 6 belgi)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-semibold shadow-md transition duration-200"
          >
            {loading ? "Yozilmoqda..." : "Ro'yxatdan o'tish"}
          </button>
        </form>

        {/* 🔹 Google Button */}
        <div className="mt-6">
          <button
            onClick={handleGoogleSignup}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-lg bg-white text-gray-900 font-semibold shadow-md hover:bg-gray-100 transition duration-200"
          >
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Google orqali ro‘yxatdan o‘tish
          </button>
        </div>

        <p className="mt-4 text-gray-400 text-sm text-center">
          Allaqachon hisobingiz bormi?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 hover:underline cursor-pointer"
          >
            Kirish
          </span>
        </p>
      </div>
    </div>
  );
}
