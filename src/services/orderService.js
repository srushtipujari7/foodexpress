
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import { db, auth } from "./firebase";

// Validate latest food prices and availability
export async function validateCart(cart) {
  if (!cart.length || cart.length > 50) {
    throw new Error("Invalid cart items.");
  }

  const items = await Promise.all(
    cart.map(async (item) => {
      const foodRef = doc(db, "foods", item.id);
      const snapshot = await getDoc(foodRef);

      if (!snapshot.exists()) {
        throw new Error(`${item.name} is no longer available.`);
      }

      const food = snapshot.data();

      if (!food.isAvailable) {
        throw new Error(`${food.name} is currently unavailable.`);
      }

      if (
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99
      ) {
        throw new Error(`Invalid quantity for ${food.name}.`);
      }

      if (!Number.isInteger(food.price) || food.price <= 0) {
        throw new Error(`Invalid price for ${food.name}.`);
      }

      return {
        foodId: snapshot.id,
        name: food.name,
        price: food.price,
        quantity: item.quantity,
      };
    })
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = subtotal >= 500 ? 0 : 40;

  return {
    items,
    subtotal,
    deliveryCharge,
    totalAmount: subtotal + deliveryCharge,
  };
}

// Place new order
export async function placeOrder(cart, deliveryDetails, expectedTotal) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please login to place an order.");
  }

  const validatedCart = await validateCart(cart);

  if (validatedCart.totalAmount !== expectedTotal) {
    throw new Error(
      "Food prices have changed. Please review your cart before ordering."
    );
  }

  const orderData = {
    userId: user.uid,
    customerName: deliveryDetails.name.trim(),
    customerEmail: user.email,
    phone: deliveryDetails.phone.trim(),
    address: deliveryDetails.address.trim(),
    city: deliveryDetails.city.trim(),
    pincode: deliveryDetails.pincode.trim(),

    ...validatedCart,

    paymentMethod: "COD",
    paymentStatus: "Pending",
    status: "Pending",

    createdAt: serverTimestamp(),
  };

  const orderRef = await addDoc(
    collection(db, "orders"),
    orderData
  );

  return orderRef.id;
}

// Get current user's orders
export async function getMyOrders() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please login to view orders.");
  }

  const ordersQuery = query(
    collection(db, "orders"),
    where("userId", "==", user.uid)
  );

  const snapshot = await getDocs(ordersQuery);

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

// Get single order
export async function getOrderById(orderId) {
  const snapshot = await getDoc(
    doc(db, "orders", orderId)
  );

  if (!snapshot.exists()) {
    throw new Error("Order not found.");
  }

  return {
    ...snapshot.data(),
    id: snapshot.id,
  };
}
