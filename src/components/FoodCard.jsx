
import { Star, Plus } from "lucide-react";

function FoodCard({ food, onAdd }) {
  return (
    <div className="food-card h-100">
      <div className="food-image-wrapper">
        <img src={food.image} alt={food.name} className="food-image" loading="lazy" />
        <span className={`food-type-badge ${food.isVeg ? "veg-badge" : "nonveg-badge"}`}>
          {food.isVeg ? "Veg" : "Non-Veg"}
        </span>
      </div>
      <div className="food-card-body">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="food-category">{food.category}</span>
          <span className="food-rating">
            <Star size={15} fill="#f59e0b" color="#f59e0b" /> {food.rating}
          </span>
        </div>
        <h5 className="food-name">{food.name}</h5>
        <p className="food-description">{food.description}</p>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="food-price">₹{food.price}</span>
          <button type="button" className="add-food-btn" onClick={() => onAdd?.(food)} disabled={!food.isAvailable} aria-label={`Add ${food.name} to cart`}>
            <Plus size={20} />
          </button>
        </div>
        {!food.isAvailable && <small className="text-danger">Currently unavailable</small>}
      </div>
    </div>
  );
}

export default FoodCard;
