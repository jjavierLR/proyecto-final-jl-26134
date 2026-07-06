import { db } from "../config/firebase.config.js";
import { collection, addDoc } from "firebase/firestore";

const products = [
  { nombre: "Laptop Dell", precio: 1200 },
  { nombre: "Mouse Logitech", precio: 25 },
  { nombre: "Teclado Redragon", precio: 45 }
];

const seedProducts = async () => {
  try {
    const colRef = collection(db, "products");

    for (const p of products) {
      await addDoc(colRef, p);
    }

    console.log("Seeder ejecutado correctamente");
    process.exit(0);
  } catch (error) {
    console.error("Error ejecutando el seeder:", error);
    process.exit(1);
  }
};

seedProducts();
