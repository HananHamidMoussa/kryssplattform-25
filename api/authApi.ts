import { auth } from "@/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

// This file gives you 3 reusable auth functions:
// signIn(email, password): log in with email/password.
// signOut(): log out current user.
// signUp(email, password, username): register new user and set display name.
// All functions wrap Firebase Auth methods.


export const signIn = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("User signed in:", userCredential.user.email);
    return userCredential.user; // optional: return the signed-in user
  } catch (error: any) {
    console.error("Oops, kunne ikke logge inn:", error.message);
    throw error; // rethrow for UI to catch
  }
};

export const signOut = async () => {
  try {
    await auth.signOut();
    console.log("Signed out successfully");
  } catch (error: any) {
    console.error("Feil ved utlogging:", error.message);
    throw error; // optional: allow UI to handle logout failures
  }
};

export const signUp = async (email: string, password: string, username: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    if (auth.currentUser) {
      await updateProfile(auth.currentUser, {
        displayName: username,
      });
    }

    return userCredential.user; // optional, return the user
  } catch (error: any) {
    console.error(`Signup error: ${error.code}, message: ${error.message}`);
    throw error; // rethrow so UI can handle it
  }
};
