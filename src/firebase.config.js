// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAG5vS4XOF7blR0qqKka5XCzboP9g8tUZg",
  authDomain: "crud-exam-c530e.firebaseapp.com",
  databaseURL: "https://crud-exam-c530e-default-rtdb.firebaseio.com",
  projectId: "crud-exam-c530e",
  storageBucket: "crud-exam-c530e.firebasestorage.app",
  messagingSenderId: "1041780185463",
  appId: "1:1041780185463:web:91e56c83dcc11de4d6a972"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default firebaseConfig