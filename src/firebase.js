
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCZ3uGK6qSNAHBrUSMqXp2ynTbrXtIlr6o",
  authDomain: "nobroker-backend.firebaseapp.com",
  projectId: "nobroker-backend",
  storageBucket: "nobroker-backend.firebasestorage.app",
  messagingSenderId: "700401134714",
  appId: "1:700401134714:web:6ac9fd10d2441572d69fc3",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
