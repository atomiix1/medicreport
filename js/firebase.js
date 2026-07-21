import {initializeApp} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig={
apiKey:"AIzaSyDEf5QlEVB81pPAamZKxQQfL5qnML5rDC8",
authDomain:"medicreport-410c7.firebaseapp.com",
projectId:"medicreport-410c7",
storageBucket:"medicreport-410c7.firebasestorage.app",
messagingSenderId:"328433095709",
appId:"1:328433095709:web:fe42036209da3169a822f4"
};

export const db=getFirestore(initializeApp(firebaseConfig));
