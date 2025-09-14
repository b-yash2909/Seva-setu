// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// import { getAnalytics } from "firebase/analytics"; // Optional

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAOKkfH_xIfieej5dyDuKx9X3uKEvVvMdg",
  authDomain: "seva-setu-6bbfb.firebaseapp.com",
  projectId: "seva-setu-6bbfb",
  storageBucket: "seva-setu-6bbfb.firebasestorage.app",
  messagingSenderId: "166444055833",
  appId: "1:166444055833:web:c5a856085340e0e3209988",
  measurementId: "G-TE7NJBTMVG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
// const analytics = getAnalytics(app); // Optional

// Export for use in app
export { auth, db, storage };
