
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "./firebase";

// Check admin role
export async function checkAdmin(uid) {
  if (!uid) return false;

  const snapshot = await getDoc(
    doc(db, "admins", uid)
  );

  return (
    snapshot.exists() &&
    snapshot.data().role === "admin" &&
    snapshot.data().isActive === true
  );
}

// Get all food items
export async function getAllFoods() {
  const snapshot = await getDocs(
    collection(db, "foods")
  );

  return snapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id,
  }));
}

// Add food
export async function addFood(foodData) {
  const reference = await addDoc(
    collection(db, "foods"),
    foodData
  );

  return reference.id;
}

// Update food
export async function updateFood(id, foodData) {
  await updateDoc(
    doc(db, "foods", id),
    foodData
  );
}

// Delete food
export async function deleteFood(id) {
  await deleteDoc(
    doc(db, "foods", id)
  );
}

// Change food availability
export async function toggleFoodAvailability(id, isAvailable) {
  await updateDoc(
    doc(db, "foods", id),
    { isAvailable }
  );
}

// Get all customer orders
export async function getAllOrders() {
  const snapshot = await getDocs(
    collection(db, "orders")
  );

  const orders = snapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id,
  }));

  return orders.sort(
    (a, b) =>
      (b.createdAt?.toMillis() || 0) -
      (a.createdAt?.toMillis() || 0)
  );
}

// Update order status
export async function updateOrderStatus(id, status) {
  await updateDoc(
    doc(db, "orders", id),
    { status }
  );
}

// Update payment status
export async function updatePaymentStatus(id, paymentStatus) {
  await updateDoc(
    doc(db, "orders", id),
    { paymentStatus }
  );
}
