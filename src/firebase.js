import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBQSpmHKMic3AxI-sN0XHTpsklDQmNDo6E",
  authDomain: "news-project-f9a99.firebaseapp.com",
  projectId: "news-project-f9a99",
  storageBucket: "news-project-f9a99.appspot.com",
  messagingSenderId: "743169970825",
  appId: "1:743169970825:web:ff27547f4beb7dca87ec58",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
