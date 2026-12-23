import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export async function getFoods() {
  const snapshot = await getDocs(collection(db, "foods"));

  return snapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id,
  }));
}