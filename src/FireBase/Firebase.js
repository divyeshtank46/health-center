// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBO8nLy7ul32mHQTwSFBRhUTOCYx7BhSTY",
    authDomain: "health-center-c7b0f.firebaseapp.com",
    projectId: "health-center-c7b0f",
    storageBucket: "health-center-c7b0f.firebasestorage.app",
    messagingSenderId: "673191191645",
    appId: "1:673191191645:web:0af18afeafcc6b523899b4",
    measurementId: "G-9M8DLBQQ96"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;