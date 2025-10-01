// src/pages/Settings.jsx
import React, { useState } from "react";

const Settings = () => {
  const [username, setUsername] = useState("John Doe");
  const [email, setEmail] = useState("johndoe@example.com");
  const [language, setLanguage] = useState("uz");

  const handleSave = (e) => {
    e.preventDefault();
    alert("Sozlamalar saqlandi ✅");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-8 text-center">
          ⚙️ Sozlamalar
        </h1>

        {/* Settings Card */}
        <div className="bg-gray-800/80 rounded-2xl shadow-xl p-6 border border-gray-700">
          <form onSubmit={handleSave} className="space-y-6">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium mb-2">Foydalanuvchi nomi</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Language */}
            <div>
              <label className="block text-sm font-medium mb-2">Til</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="uz">O‘zbekcha</option>
                <option value="en">English</option>
                <option value="ru">Русский</option>
              </select>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">Yangi parol</label>
              <input
                type="password"
                placeholder="********"
                className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="w-full p-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md transition"
            >
              💾 Saqlash
            </button>
          </form>
        </div>

        {/* Extra Info */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          Made with ❤️ | News Project Settings
        </div>
      </div>
    </div>
  );
};

export default Settings;
