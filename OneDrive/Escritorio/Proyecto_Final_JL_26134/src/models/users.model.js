import { collection, query, where, getDocs } from "firebase/firestore";
import db from "../config/firebase.config.js";


const usersCollection = collection(db, "users");

export const getUserByEmailModel = async (email) => {
  const q = query(usersCollection, where("email", "==", email));
  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
};
