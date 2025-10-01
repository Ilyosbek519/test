import React from "react";
import { Phone, Send, Instagram } from "lucide-react";

const Number = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-200 flex items-center justify-center p-6">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-extrabold text-blue-400 mb-6">
          🔢 Contact Info
        </h1>

        {/* Phone */}
        <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition mb-4">
          <Phone className="text-blue-400" size={22} />
          <a
            href="tel:+998937752057"
            className="text-lg font-medium hover:text-blue-300 transition"
          >
            +998 93 775 20 57
          </a>
        </div>

        {/* Telegram */}
        <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition mb-4">
          <Send className="text-sky-400" size={22} />
          <a
            href="https://t.me/ilyosbek_mashrabjonov"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-medium hover:text-sky-300 transition"
          >
            Telegram
          </a>
        </div>

        {/* Instagram */}
        <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition">
          <Instagram className="text-pink-500" size={22} />
          <a
            href="https://www.instagram.com/mashrabjonovv.44/?__pwa=1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-medium hover:text-pink-400 transition"
          >
            Instagram
          </a>
        </div>
      </div>
    </div>
  );
};

export default Number;
