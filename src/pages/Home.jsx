import React, { useEffect, useState } from "react";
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
  updateDoc,
  increment,
  where,
} from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";

const Home = () => {
  const { user } = useAuth();
  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userComments, setUserComments] = useState([]);
  const [tick, setTick] = useState(0);

  const commentsRef = collection(db, "comments");
  const H24 = 24 * 60 * 60 * 1000;

  const getAvatar = (name) =>
    `https://api.dicebear.com/9.x/notionists-neutral/svg?seed=${encodeURIComponent(
      name || "anon"
    )}`;

  useEffect(() => {
    const q = query(commentsRef, orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const now = Date.now();
      const commentsData = [];

      for (const docSnap of snapshot.docs) {
        const data = docSnap.data();
        const id = docSnap.id;

        if (data.createdAt) {
          const created = data.createdAt.toDate().getTime();
          if (now - created > H24) {
            await deleteDoc(doc(db, "comments", id));
            continue;
          }
        }

        commentsData.push({
          id,
          ...data,
          photo: data.photo || getAvatar(data.name),
        });
      }
      setCommentsList(commentsData);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const getRemainingTime = (createdAt) => {
    if (!createdAt) return "";
    const now = Date.now();
    const created = createdAt.toDate().getTime();
    const remaining = H24 - (now - created);
    if (remaining <= 0) return "0h 0m 0s";

    const h = Math.floor(remaining / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);

    return `${h}h ${m}m ${s}s`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const name = user?.displayName || user?.email || "Anonim";

    await addDoc(commentsRef, {
      name,
      photo: user?.photoURL || getAvatar(name),
      text: comment,
      createdAt: serverTimestamp(),
      likes: 0,
      uid: user?.uid || null,
    });

    setComment("");
  };

  const handleLike = async (id) => {
    const liked = JSON.parse(localStorage.getItem("likedComments")) || [];
    if (liked.includes(id)) return;

    const docRef = doc(db, "comments", id);
    await updateDoc(docRef, { likes: increment(1) });

    localStorage.setItem("likedComments", JSON.stringify([...liked, id]));
  };

  const openUserComments = (clickedUser) => {
    if (!clickedUser?.uid) return;
    const q = query(
      commentsRef,
      where("uid", "==", clickedUser.uid),
      orderBy("createdAt", "desc")
    );
    onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        photo: doc.data().photo || getAvatar(doc.data().name),
      }));
      setUserComments(data);
      setSelectedUser(clickedUser);
      setModalOpen(true);
    });
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50 text-gray-900 
      dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-black dark:text-gray-200">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Kommentlar</h2>
        {user && (
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => openUserComments(user)}
          >
            <img
              src={user.photoURL || getAvatar(user.displayName || user.email)}
              alt="profile"
              className="w-10 h-10 rounded-full border-2 border-blue-500"
            />
            <span className="hidden sm:block">{user.email}</span>
          </div>
        )}
      </div>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Sharhingizni yozing..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 p-3 rounded-lg 
              bg-white text-gray-900 border border-gray-300 
              focus:outline-none focus:ring-2 focus:ring-blue-500 
              dark:bg-gray-800 dark:text-white dark:border-gray-700"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg text-white 
              bg-blue-600 hover:bg-blue-700 
              dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Yuborish
          </button>
        </form>
      ) : (
        <p className="mb-6 text-gray-500">Sharh yozish uchun login qiling</p>
      )}

      <div className="space-y-4">
        {commentsList.map((c) => (
          <div
            key={c.id}
            className="relative p-4 rounded-lg border flex justify-between items-start group hover:shadow-xl transition 
              bg-gray-100 border-gray-200 
              dark:bg-gray-800 dark:border-gray-700"
          >
            <div className="flex gap-3">
              <img
                src={c.photo}
                alt="user"
                className="w-10 h-10 rounded-full cursor-pointer"
                onClick={() =>
                  openUserComments({
                    uid: c.uid,
                    email: c.name,
                    photoURL: c.photo,
                  })
                }
              />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{c.name}</p>
                <p className="text-gray-800 dark:text-gray-300">{c.text}</p>

                <button
                  onClick={() => handleLike(c.id)}
                  className="mt-2 px-3 py-1 text-sm rounded bg-pink-500 text-white hover:bg-pink-600"
                >
                  ❤️ Like ({c.likes || 0})
                </button>
              </div>
            </div>

            {c.createdAt && (
              <div className="absolute top-2 right-2 px-2 py-1 rounded text-xs font-mono 
                bg-gray-200 text-gray-800 
                dark:bg-gray-700/80 dark:text-white">
                {getRemainingTime(c.createdAt)}
              </div>
            )}
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-96 p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
              onClick={() => setModalOpen(false)}
            >
              ✖
            </button>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={selectedUser?.photoURL || getAvatar(selectedUser?.email)}
                alt="profile"
                className="w-10 h-10 rounded-full border"
              />
              <h3 className="text-xl font-bold">{selectedUser?.email}</h3>
            </div>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {userComments.length > 0 ? (
                userComments.map((c) => (
                  <div key={c.id} className="p-3 rounded bg-gray-100 dark:bg-gray-700">
                    <p className="text-gray-800 dark:text-white">{c.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">Komment yo‘q.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
