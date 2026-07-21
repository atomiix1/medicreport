import {initializeApp} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import {getFirestore, enableIndexedDbPersistence} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig={
apiKey:"AIzaSyDEf5QlEVB81pPAamZKxQQfL5qnML5rDC8",
authDomain:"medicreport-410c7.firebaseapp.com",
projectId:"medicreport-410c7",
storageBucket:"medicreport-410c7.firebasestorage.app",
messagingSenderId:"328433095709",
appId:"1:328433095709:web:fe42036209da3169a822f4"
};

export const db=getFirestore(initializeApp(firebaseConfig));

// Enable offline persistence
enableIndexedDbPersistence(db).catch((err) => {
 if (err.code === 'failed-precondition') {
  console.log('Multiple tabs open, persistence can only be enabled in one tab at a time.');
 } else if (err.code === 'unimplemented') {
  console.log('The current browser does not support all of the features required to enable persistence.');
 }
});
