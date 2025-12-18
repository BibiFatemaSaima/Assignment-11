// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKn_pvc6Cvm56Dn__x_3LBKd4JwSvVLi8",
  authDomain: "ass11-firebase-auth.firebaseapp.com",
  projectId: "ass11-firebase-auth",
  storageBucket: "ass11-firebase-auth.firebasestorage.app",
  messagingSenderId: "61537820706",
  appId: "1:61537820706:web:b316748d71d173ca326a7b",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
