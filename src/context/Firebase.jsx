import { createContext, useContext, useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";
const FirebaseContext = createContext(null);

const firebaseConfig = {
  apiKey: "AIzaSyDa_lFCqEEuqrHgEAqSH8RN716zt0-1PQo",
  authDomain: "assig-ca286.firebaseapp.com",
  projectId: "assig-ca286",
  storageBucket: "assig-ca286.firebasestorage.app",
  messagingSenderId: "898480245794",
  appId: "1:898480245794:web:f62caf0f64f1e40ddc4e7b",
};

const firebaseApp = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();
const fireStore = getFirestore(firebaseApp);
export const useFirebase = () => useContext(FirebaseContext);

export const FirebaseProvider = (props) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(firebaseAuth, (user) => {
      console.log(user);
      if (user) setUser(user);
      else setUser(null);
    });
  }, []);

  const signupUserwithEmilAndPassword = (email, password) =>
    createUserWithEmailAndPassword(firebaseAuth, email, password);

  const signinUserWithEmailAndPassword = (email, password) =>
    signInWithEmailAndPassword(firebaseAuth, email, password);
  const signinWithGoogle = () => signInWithPopup(firebaseAuth, googleProvider);
  const isLoggedin = user ? true : false;

  //
  const handleCreateProducts = async (pname, price, pid, image, offer) => {
    try {
      // Validation
      if (!pname || !price || !pid || !image) {
        alert("All fields are required");
        return;
      }

      const productRef = await addDoc(collection(fireStore, "products"), {
        pname,
        price: Number(price),
        pid,
        image,
        offer,

        // User Info
        userId: user.uid,
        userEmail: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,

        // Timestamp
        createdAt: new Date(),
      });

      console.log("Product Added:", productRef.id);
      alert("Product Added Successfully");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  const listAllProducts = () => {
    return getDocs(collection(fireStore, "products"));
  };
  return (
    <FirebaseContext.Provider
      value={{
        signupUserwithEmilAndPassword,
        signinUserWithEmailAndPassword,
        signinWithGoogle,
        isLoggedin,
        handleCreateProducts,
        listAllProducts,
      }}
    >
      {props.children}
    </FirebaseContext.Provider>
  );
};
