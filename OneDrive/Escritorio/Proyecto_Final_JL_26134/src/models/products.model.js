import { db } from "../config/firebase.config.js";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc
} from "firebase/firestore";

const COLLECTION_NAME = "products";

export const getAllProducts = async () => {
  const colRef = collection(db, COLLECTION_NAME);
  const snapshot = await getDocs(colRef);

  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data()
  }));
};

export const getProductById = async (id) => {
  const ref = doc(db, COLLECTION_NAME, id);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data()
  };
};

export const createProduct = async (data) => {
  const colRef = collection(db, COLLECTION_NAME);
  const docRef = await addDoc(colRef, data);

  return {
    id: docRef.id,
    ...data
  };
};

export const deleteProduct = async (id) => {
  const ref = doc(db, COLLECTION_NAME, id);
  await deleteDoc(ref);
};

export const updateProduct = async (id, data) => {
  const ref = doc(db, COLLECTION_NAME, id);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) return null;

  await updateDoc(ref, data);

  return {
    id,
    ...data
  };
};
