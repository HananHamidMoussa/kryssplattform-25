import { Platform } from "react-native";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries



// Note that I have put firebaseEnv.js in .gitignore to avoid pushing sensitive info to GitHub
// Instead I have pushed firebaseEnv.example.js as a template for you to create your own firebaseEnv.js
// You need to copy firebaseEnv.example.js, rename it to firebaseEnv.js and fill in your own Firebase config values



import firebaseConfig from "./firebaseEnv";
import { getFirestore } from "firebase/firestore";
import {getStorage, ref} from "firebase/storage";
import { getAuth, getReactNativePersistence, browserLocalPersistence} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
if (Platform.OS === "web") {
  auth.setPersistence(browserLocalPersistence); // Web persistence
} else {
  auth.setPersistence(getReactNativePersistence(ReactNativeAsyncStorage)); // Mobile persistence
}
export { auth };
export const db = getFirestore(app);
const storage = getStorage(app);
export const getStorageRef = (path) => ref(storage, path);
