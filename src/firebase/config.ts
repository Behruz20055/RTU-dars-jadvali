// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBZkeMxrg7MQmvygkP_l-cwOAzMquvcx8E",
  authDomain: "rtu-admin.firebaseapp.com",
  projectId: "rtu-admin",
  storageBucket: "rtu-admin.firebasestorage.app",
  messagingSenderId: "1040859746178",
  appId: "1:1040859746178:web:3dd379fcb8ac573d42899b",
  measurementId: "G-TFDXFJTP79"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only in browser environment
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export const auth = getAuth(app);
export { analytics };
export default app;
