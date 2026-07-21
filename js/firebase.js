import {initializeApp} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import {getDatabase, ref, onValue, set} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const firebaseConfig={
  apiKey:"AIzaSyDEf5QlEVB81pPAamZKxQQfL5qnML5rDC8",
  authDomain:"medicreport-410c7.firebaseapp.com",
  projectId:"medicreport-410c7",
  databaseURL:"https://medicreport-410c7-default-rtdb.europe-west1.firebasedatabase.app",
  storageBucket:"medicreport-410c7.firebasestorage.app",
  messagingSenderId:"328433095709",
  appId:"1:328433095709:web:fe42036209da3169a822f4"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export {ref, onValue, set};
