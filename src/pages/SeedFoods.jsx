import { useState } from "react";
import { signInWithEmailAndPassword, signOut, } from "firebase/auth";
import { auth } from "../services/firebase";
import { seedFoods } from "../services/foodService";
function SeedFoods() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  async function handleSeed(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setSuccess(false);
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const count = await seedFoods();
      setSuccess(true);
      setMessage(
        `${count} food items added successfully!`
      );
    } catch (error) {
      setMessage(error.message);
    } finally {
      try {
        await signOut(auth);
      } catch (error) {
        console.error(error);
      } finally {
        setPassword("");
        setLoading(false);
      }
    }
  }
  return (
    <div className="container py-5">
      <div className="card p-4 mx-auto shadow-sm" style={{ maxWidth: "450px" }} >
        <h2>FoodExpress Setup</h2>
        <p className="text-muted">
          Insert sample food items into Firestore.
        </p>
        <form onSubmit={handleSeed}>
          <div className="mb-3">
            <label className="form-label">
              Email
            </label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">
              Password
            </label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn food-btn w-100" disabled={loading} >
            {loading ? "Adding..." : "Add Sample Foods"}
          </button>
        </form>
        {message && (
          <div
            className={`alert mt-3 ${
              success ? "alert-success" : "alert-danger"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
export default SeedFoods;
