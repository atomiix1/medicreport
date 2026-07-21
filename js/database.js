import {db} from "./firebase.js";
import {doc,getDoc,setDoc,onSnapshot} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const ref=doc(db,"configs","default");

export async function loadConfig(){
 const s=await getDoc(ref);
 return s.data();
}
export async function saveConfig(cfg){
 await setDoc(ref,cfg);
}
export function subscribe(cb){
 return onSnapshot(ref,s=>cb(s.data()));
}
