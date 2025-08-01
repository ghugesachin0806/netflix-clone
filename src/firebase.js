import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyDGT9ARl8620HwSnwdKAvtunbjpPbdyZhU",
  authDomain: "netflix-clone-ef028.firebaseapp.com",
  projectId: "netflix-clone-ef028",
  storageBucket: "netflix-clone-ef028.firebasestorage.app",
  messagingSenderId: "213977785104",
  appId: "1:213977785104:web:caa0089ddbfee52765bb95",
  measurementId: "G-3GHCQZX6GC",
};

const app = initializeApp(firebaseConfig);

// ----------------------------- written code ---------------------------------------------
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
};

const signin = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
};

const logout = () => {
  signOut(auth);
};

export { auth, db, logout, signin, signup };

