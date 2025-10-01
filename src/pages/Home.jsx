import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  deleteDoc,
  doc,
} from "firebase/firestore";

const Home = () => {
  const { user } = useAuth();
  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState([]);
  const commentsRef = collection(db, "comments");
  const H24 = 24 * 60 * 60 * 1000; // 24h in ms

  // Firestore real-time listener
  useEffect(() => {
    const q = query(commentsRef, orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const now = new Date().getTime();

      const commentsData = snapshot.docs
        .map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }))
        .filter((c) => {
          if (!c.createdAt) return true;
          const created = c.createdAt.toDate().getTime();
          if (now - created > H24) {
            // 24h dan oshgan commentni o'chirish
            deleteDoc(doc(db, "comments", c.id));
            return false;
          }
          return true;
        });

      setCommentsList(commentsData);
    });

    return () => unsubscribe();
  }, []);

  // Comment yuborish
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    await addDoc(commentsRef, {
      text: comment,
      userEmail: user?.email,
      createdAt: serverTimestamp(),
    });

    setComment("");
  };

  // Real-time timer uchun
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const getRemainingTime = (createdAt) => {
    const now = new Date().getTime();
    const created = createdAt.toDate().getTime();
    const remaining = H24 - (now - created);
    if (remaining <= 0) return "0h 0m 0s";

    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-white">Kommentlar</h2>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Sharhingizni yozing..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white"
          >
            Yuborish
          </button>
        </form>
      ) : (
        <p className="text-gray-400">Komment yozish uchun tizimga kiring</p>
      )}

      <div className="space-y-4">
        {commentsList.map((c) => (
          <div
            key={c.id}
            className="relative p-4 bg-gray-800 rounded-lg border border-gray-700 flex justify-between items-start group hover:shadow-xl transition"
          >
            {/* Comment matni va user email */}
            <div>
              <p className="text-gray-300">{c.text}</p>
              <p className="text-xs text-gray-500 mt-1">{c.userEmail}</p>
            </div>

            {/* Timer card burchagida */}
            {c.createdAt && (
              <div className="absolute top-2 right-2 px-2 py-1 bg-gray-700/80 text-xs rounded text-white font-mono">
                {getRemainingTime(c.createdAt)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
 