import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC0-1JyEjGPlb_zIn5n_GMCT28Swu6IRx4",
  authDomain: "ai-resume-builder-ae05c.firebaseapp.com",
  projectId:  "ai-resume-builder-ae05c",
  appId: "1:246915196506:web:b01e4fd87d21c0c4265a63",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
