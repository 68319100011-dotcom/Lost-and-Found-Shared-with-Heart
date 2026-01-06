// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔥 Firebase config (ของคุณ)
const firebaseConfig = {
  apiKey: "AIzaSyAkLyx5Mc32I8NLOVp7V0tUwkCGcXFOtwg",
  authDomain: "lost-and-shared.firebaseapp.com",
  projectId: "lost-and-shared",
  storageBucket: "lost-and-shared.firebasestorage.app",
  messagingSenderId: "709101017800",
  appId: "1:709101017800:web:3410b1f2be08b28c04e3fd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export ใช้งาน
export const auth = getAuth(app);
export const db = getFirestore(app);
console.log("🔥 Firebase connected!");