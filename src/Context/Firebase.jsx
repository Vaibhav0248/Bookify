import { createContext, useContext, useState, useEffect } from "react";
import { initializeApp } from "firebase/app"
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword, 
  GoogleAuthProvider, 
  signInWithPopup, 
  onAuthStateChanged,
  
} from "firebase/auth"
import { getFirestore, collection, addDoc, getDoc, doc, getDocs, query, where} from "firebase/firestore"
import axios from "axios";

const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "bookify_app"); // Set up in Cloudinary
  formData.append("cloud_name", "dgmllpa9h");
  formData.append("folder", "books");

  try {
    const response = await axios.post(
      "https://api.cloudinary.com/v1_1/dgmllpa9h/image/upload",
      formData
    );
    return response.data.secure_url; // Return the image URL
  } catch (error) {
    console.error("Upload failed", error);
  }
};
const fetchImagesFromCloudinary = async () => {
  const cloudName = "dgmllpa9h";  
  const folder = "books"; // Folder name

  try {
    const response = await fetch(
      `https://res.cloudinary.com/${cloudName}/resources/image/fetch?prefix=${folder}`
    );
    const data = await response.json();
    return data.resources; // Returns a list of images in the folder
  } catch (error) {
    console.error("Error fetching images:", error);
    return [];
  }
};


const FirebaseContext = createContext()
const Provider = new GoogleAuthProvider()
export const useFirebase = () => useContext(FirebaseContext)

const firebaseConfig = {
  apiKey: "AIzaSyCr34ugOfkFh3mO1WMZeV3v0OeVyl2PNpc",
  authDomain: "bookify-faf55.firebaseapp.com",
  projectId: "bookify-faf55",
  storageBucket: "bookify-faf55.firebasestorage.app",
  messagingSenderId: "607158479853",
  appId: "1:607158479853:web:5d33a07bb0589ddc0895e4"
};
const firebaseapp = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(firebaseapp)
const firestore = getFirestore(firebaseapp)

export const FirebaseProvider = (props) => {

  const [user, setuser] = useState(null)

  useEffect(() => {
    onAuthStateChanged(firebaseAuth, (user) => {
      if (user) {
        setuser(user)
      } else {
        console.log("You are logged out")
        setuser(null)
      }
    })
  })


  const Signup = (name, email, password) => createUserWithEmailAndPassword(firebaseAuth, name, email, password)
  const Login = (name, email, password) => signInWithEmailAndPassword(firebaseAuth, name, email, password)
  const SigninWithGoogle = () => {signInWithPopup(firebaseAuth, Provider)}

  console.log(user)
  const listAllbooks = () =>{
    return getDocs(collection(firestore, 'books'))
  }

  const getBookByid = async (id) =>{
    const docRef = doc(firestore, "books" , id)
    const result = await getDoc(docRef)
    return result;
  }

  

  const placeOrder = async(bookid, qyt) =>{
    const collectionRef = collection(firestore, 'books', bookid, 'orders')
    const result = await addDoc(collectionRef, {
      userID: user.uid,
      userEmail: user.email,
      displayName: user.displayName,
      qyt: Number(qyt),
    })
    return result
  }

  const fetchmyBooks = async (userID) => {
    const collectionRef = collection(firestore, 'books')
    const q = query(collectionRef, where("userID", "==", userID ))
    const result = await getDocs(q)
    return result
  }

  const getOrders = async (bookId) =>{
    const collectionRef = collection(firestore, 'books', bookId, 'orders')
    const result = await getDocs(collectionRef)
    return result
  }

  const isLoggedIn = user ? true : false

const handlecreatingNewListing = async (name, isbnNumber, price, file) => {
  if (!user) {
    console.error("User not logged in");
    return;
  }

  try {
    // Upload image to Cloudinary
    const imageUrl = await uploadImageToCloudinary(file);

    // Store book details with image URL in Firestore
    const docRef = await addDoc(collection(firestore, "books"), {
      name,
      isbnNumber: Number(isbnNumber),
      price: Number(price),
      imageUrl, // Store the uploaded image URL
      userID: user.uid,
      userEmail: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      timestamp: new Date(),
    });

    console.log("Book added with image:", docRef.id);
  } catch (error) {
    console.error("Error creating listing:", error);
  }
};


  return (
    <FirebaseContext.Provider value={{ Signup, Login, SigninWithGoogle,handlecreatingNewListing, 
    listAllbooks, getBookByid , placeOrder, fetchmyBooks, isLoggedIn, user, getOrders }}>
      {props.children}
    </FirebaseContext.Provider>
  )
}