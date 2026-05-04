import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCkPSR4RYtEcQ0aCrH1_z0nfCfqtYvMNeY",
  authDomain: "netflix-clone-5e4ad.firebaseapp.com",
  projectId: "netflix-clone-5e4ad",
  storageBucket: "netflix-clone-5e4ad.appspot.com",
  messagingSenderId: "616449514401",
  appId: "1:616449514401:web:c0ed0d3b8dbf3eaa6349e0",
  databaseURL: "https://netflix-clone-5e4ad-default-rtdb.firebaseio.com/"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);