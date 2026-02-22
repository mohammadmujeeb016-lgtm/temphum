import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey:  "AIzaSyAloOkKsOCsii7w9fCMQ5LRHU_YJzkRwUA",
  authDomain: "esp-led-61509.firebaseapp.com",
  databaseURL: "https://esp-led-61509-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:  "esp-led-61509",
  storageBucket:"esp-led-61509.firebasestorage.app",
  messagingSenderId: "189799492448",
  appId: "1:189799492448:web:7f04f50bbf3acf2fd44c05",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);