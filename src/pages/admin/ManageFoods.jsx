import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Search, X, } from "lucide-react";
import { getAllFoods, addFood, updateFood, deleteFood, toggleFoodAvailability, } from "../../services/adminService";
const categories = [
  "Pizza",
  "Burger",
  "Biryani",
  "Chinese",
  "Snacks",
  "Desserts",
  "Beverages",
];
const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "Pizza",
  image: "",
  rating: 0,
  isVeg: true,
  isAvailable: true,
};
function ManageFoods() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  async function fetchFoods() {
    try {
      setLoading(true);
      const data = await getAllFoods();
      setFoods(data);
    } catch {
      setError("Unable to load food items.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let active = true;
    getAllFoods()
      .then(data => { if (active) setFoods(data); })
      .catch(() => { if (active) setError("Unable to load food items."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  function handleChange(event) {
    const { name, value, type, checked } =
      event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));
  }
  function openAddForm() {
    setFormData({ ...initialForm });
    setEditingId(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  }
  function openEditForm(food) {
    setFormData({
      name: food.name,
      description: food.description,
      price: food.price,
      category: food.category,
      image: food.image,
      rating: food.rating,
      isVeg: food.isVeg,
      isAvailable: food.isAvailable,
    });
    setEditingId(food.id);
    setError("");
    setSuccess("");
    setShowForm(true);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const price = Number(formData.price);
    const rating = Number(formData.rating);
    if (
      formData.name.trim().length < 2 ||
      !Number.isInteger(price) ||
      price <= 0 ||
      rating < 0 ||
      rating > 5 ||
      !Number.isFinite(rating) ||
      !/^https:\/\/.+/.test(formData.image.trim())
    ) {
      setError("Please enter valid food details.");
      return;
    }
    const foodData = {
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
      image: formData.image.trim(),
      price,
      rating,
    };
    try {
      setSaving(true);
      if (editingId) {
        await updateFood(editingId, foodData);
        setSuccess("Food updated successfully.");
      } else {
        await addFood(foodData);
        setSuccess("Food added successfully.");
      }
      setShowForm(false);
      setFormData({ ...initialForm });
      setEditingId(null);
      await fetchFoods();
    } catch {
      setError("Unable to save food item.");
    } finally {
      setSaving(false);
    }
  }
  async function handleDelete(food) {
    if (
      !window.confirm(
        `Delete ${food.name}?`
      )
    ) return;
    try {
      setSaving(true);
      setError("");
      setSuccess("");
      await deleteFood(food.id);
      setSuccess("Food deleted successfully.");
      await fetchFoods();
    } catch {
      setError("Unable to delete food.");
    } finally {
      setSaving(false);
    }
  }
  async function handleAvailability(food) {
    try {
      setSaving(true);
      setError("");
      setSuccess("");
      await toggleFoodAvailability(
        food.id,
        !food.isAvailable
      );
      await fetchFoods();
    } catch {
      setError("Unable to update availability.");
    } finally {
      setSaving(false);
    }
  }
  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <h1>Manage Foods</h1>
          <p className="text-muted">
            Add, edit and manage menu items.
          </p>
        </div>
        <button className="btn cart-primary-btn" onClick={openAddForm} disabled={saving} >
          <Plus size={19} className="me-2" />
          Add Food
        </button>
      </div>
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}
      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}
      {/* Add / Edit Food Form */}
      {showForm && (
        <div className="admin-panel mb-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="mb-0">
              {editingId ? "Edit Food" : "Add New Food"}
            </h4>
            <button className="btn btn-light" onClick={() => setShowForm(false)} disabled={saving} aria-label="Close form" >
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">
                  Food Name
                </label>
                <input name="name" className="form-control" value={formData.name} onChange={handleChange} maxLength={100} required />
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Category
                </label>
                <select name="category" className="form-select" value={formData.category} onChange={handleChange} >
                  {categories.map((category) => (
                    <option key={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Price (₹)
                </label>
                <input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange} min="1" step="1" required />
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Rating
                </label>
                <input type="number" name="rating" className="form-control" value={formData.rating} onChange={handleChange} min="0" max="5" step="0.1" required />
              </div>
              <div className="col-12">
                <label className="form-label">
                  Description
                </label>
                <textarea name="description" className="form-control" rows="3" value={formData.description} onChange={handleChange} maxLength={1000} required />
              </div>
              <div className="col-12">
                <label className="form-label">
                  Image URL
                </label>
                <input
                  type="url"
                  name="image"
                  className="form-control"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://..."
                  required
                />
              </div>
              {formData.image.startsWith("https://") && (
                <div className="col-12">
                  <img src={formData.image} alt="Food preview" className="admin-image-preview" />
                </div>
              )}
              <div className="col-md-6">
                <label className="form-check">
                  <input type="checkbox" name="isVeg" className="form-check-input" checked={formData.isVeg} onChange={handleChange} />
                  Vegetarian
                </label>
              </div>
              <div className="col-md-6">
                <label className="form-check">
                  <input type="checkbox" name="isAvailable" className="form-check-input" checked={formData.isAvailable} onChange={handleChange} />
                  Available
                </label>
              </div>
            </div>
            <button type="submit" className="btn cart-primary-btn mt-4" disabled={saving} >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Food"
                  : "Add Food"}
            </button>
          </form>
        </div>
      )}
      {/* Food List */}
      <div className="admin-panel">
        <div className="admin-search mb-4">
          <Search size={20} />
          <input className="form-control" placeholder="Search food items..." value={search} onChange={(event) => setSearch(event.target.value) } />
        </div>
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-warning" />
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Food Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Type</th>
                  <th>Availability</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFoods.map((food) => (
                  <tr key={food.id}>
                    <td>
                      <img src={food.image} alt={food.name} className="admin-food-image" />
                    </td>
                    <td className="fw-semibold">
                      {food.name}
                    </td>
                    <td>{food.category}</td>
                    <td>₹{food.price}</td>
                    <td>
                      <span className={ food.isVeg ? "text-success" : "text-danger" } >
                        {food.isVeg ? "Veg" : "Non-Veg"}
                      </span>
                    </td>
                    <td>
                      <button
                        className={`btn btn-sm ${
                          food.isAvailable
                            ? "btn-outline-success"
                            : "btn-outline-danger"
                        }`}
                        onClick={() =>
                          handleAvailability(food)
                        }
                        disabled={saving}
                      >
                        {food.isAvailable
                          ? "Available"
                          : "Unavailable"}
                      </button>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-outline-primary" onClick={() => openEditForm(food)} disabled={saving} aria-label="Edit food" >
                          <Pencil size={17} />
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(food)} disabled={saving} aria-label="Delete food" >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredFoods.length === 0 && (
              <p className="text-center text-muted py-4">
                No food items found.
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}
export default ManageFoods;
