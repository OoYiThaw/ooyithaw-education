
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import { auth, db } from "./firebase-config.js";

// REGISTER
export async function registerUser(name, email, password) {
  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(result.user, {
      displayName: name
    });

    await setDoc(doc(db, "users", result.user.uid), {
      uid: result.user.uid,
      name: name,
      email: email,
      role: "student",
      createdAt: serverTimestamp()
    });

    return { success: true, user: result.user };

  } catch (error) {
    return { success: false, message: error.message };
  }
}

// LOGIN
export async function loginUser(email, password) {
  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return { success: true, user: result.user };

  } catch (error) {
    return { success: false, message: error.message };
  }
}

// LOGOUT
export async function logoutUser() {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

// GET USER PROFILE
export async function getUserProfile(uid) {
  try {
    const snapshot = await getDoc(doc(db, "users", uid));

    if (snapshot.exists()) {
      return snapshot.data();
    }

    return null;

  } catch (error) {
    console.error(error);
    return null;
  }
}

// AUTH STATE
export function watchAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}
