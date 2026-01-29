import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBS5MKuLkfg9UhwT5xNeZIx9Z_tllDA5ME",
  authDomain: "auto-peca.firebaseapp.com",
  projectId: "auto-peca",
  storageBucket: "auto-peca.firebasestorage.app",
  messagingSenderId: "819627467083",
  appId: "1:819627467083:web:c1fe2d34c0a6fd7b9e48ce"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
