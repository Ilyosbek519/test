import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../contexts/AuthContext";
import { Menu, X, Sun, Moon } from "lucide-react";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { user, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      setOpen(false);
      setMobileOpen(false);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem("darkMode", !darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const avatarUrl = isAuthenticated
    ? `https://api.dicebear.com/9.x/notionists-neutral/svg?seed=${
        user?.displayName || user?.email
      }`
    : null;

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white shadow-lg dark:from-gray-800 dark:via-gray-900 dark:to-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <Link
          to="/home"
          className="font-extrabold text-2xl tracking-wide hidden md:block"
        >
          <img src="./images/text.png" width={55} alt="logo" />
        </Link>

        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={32} />
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex gap-6 font-medium">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? "text-blue-400" : "hover:text-blue-300 transition"
            }
          >
            {t("home")}
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-blue-400" : "hover:text-blue-300 transition"
            }
          >
            {t("about")}
          </NavLink>
          <NavLink
            to="/number"
            className={({ isActive }) =>
              isActive ? "text-blue-400" : "hover:text-blue-300 transition"
            }
          >
            {t("number")}
          </NavLink>
          <NavLink
            to="/news"
            className={({ isActive }) =>
              isActive ? "text-blue-400" : "hover:text-blue-300 transition"
            }
          >
            {t("news")}
          </NavLink>
        </div>

        <div className="flex gap-4 items-center">
          <select
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            className="bg-gray-800 text-white border border-gray-600 rounded px-2 py-1 focus:outline-none dark:bg-gray-700 dark:text-white"
          >
            <option value="uz">UZ</option>
            <option value="en">EN</option>
            <option value="ru">RU</option>
          </select>

          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-700 transition"
            title={darkMode ? "Light Mode" : "Dark Mode"}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {isAuthenticated && avatarUrl && (
            <div className="relative hidden md:block">
              <img
                width={42}
                src={avatarUrl}
                alt="profile"
                className="rounded-full cursor-pointer border-2 border-gray-600 hover:border-blue-400 hover:scale-105 transition"
                onClick={() => setOpen(!open)}
              />
              {open && (
                <div className="absolute right-0 mt-3 w-56 rounded-2xl shadow-lg bg-gray-800/95 backdrop-blur-md border border-gray-700 overflow-hidden animate-fadeIn z-50 dark:bg-gray-900/95">
                  <div className="px-4 py-3 border-b border-gray-700 flex items-center gap-3">
                    <img
                      src={avatarUrl}
                      alt="profile"
                      className="w-10 h-10 rounded-full border border-gray-600"
                    />
                    <div>
                      <p className="text-sm font-semibold">{user?.email}</p>
                      <p className="text-xs text-gray-400">Online</p>
                    </div>
                  </div>
                  <Link
                    to="/settings"
                    className="block px-4 py-3 text-sm hover:bg-gray-700/60 transition dark:hover:bg-gray-800"
                    onClick={() => setOpen(false)}
                  >
                    ⚙️ {t("settings")}
                  </Link>
                  <button
                    className="w-full text-left px-4 py-3 text-sm hover:bg-gray-700/60 transition dark:hover:bg-gray-800"
                    onClick={handleLogout}
                  >
                    🚪 {t("logout")}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="relative bg-gray-900/95 w-[95%] max-w-sm mx-auto rounded-2xl shadow-2xl border border-gray-700 p-6 animate-fadeIn dark:bg-gray-800/95">
            <button
              className="absolute top-4 right-4 text-gray-300 hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              <X size={28} />
            </button>

            {isAuthenticated && avatarUrl && (
              <div className="flex items-center gap-4 mb-6 border-b border-gray-700 pb-4">
                <img
                  src={avatarUrl}
                  alt="profile"
                  className="w-12 h-12 rounded-full border border-gray-600"
                />
                <div>
                  <p className="text-base font-semibold">{user?.email}</p>
                  <p className="text-sm text-gray-400">Online</p>
                </div>
              </div>
            )}

            <nav className="flex flex-col gap-4 text-lg font-medium">
              <NavLink
                to="/home"
                onClick={() => setMobileOpen(false)}
                className="hover:text-blue-400 transition"
              >
                {t("home")}
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="hover:text-blue-400 transition"
              >
                {t("about")}
              </NavLink>
              <NavLink
                to="/number"
                onClick={() => setMobileOpen(false)}
                className="hover:text-blue-400 transition"
              >
                {t("number")}
              </NavLink>
              <NavLink
                to="/news"
                onClick={() => setMobileOpen(false)}
                className="hover:text-blue-400 transition"
              >
                {t("news")}
              </NavLink>
              {isAuthenticated && (
                <>
                  <Link
                    to="/settings"
                    onClick={() => setMobileOpen(false)}
                    className="hover:text-blue-400 transition"
                  >
                    ⚙️ {t("settings")}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left hover:text-red-400 transition"
                  >
                    🚪 {t("logout")}
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
