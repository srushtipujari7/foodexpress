
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Utensils } from "lucide-react";
import toast from "react-hot-toast";
import FoodCard from "../components/FoodCard";
import { categories } from "../data/foods";
import { getFoods } from "../services/foodService";
import { useCart } from "../context/CartContext";

function Menu() {
  const { addToCart } = useCart();
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [foodType, setFoodType] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "All";

  useEffect(() => {
    async function loadFoods() {
      try {
        const data = await getFoods();
        setFoods(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load food items. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    loadFoods();
  }, []);

  const filteredFoods = foods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = selectedCategory === "All" || food.category === selectedCategory;
    const matchesType = foodType === "All" || (foodType === "Veg" && food.isVeg) || (foodType === "Non-Veg" && !food.isVeg);
    return matchesSearch && matchesCategory && matchesType && food.isAvailable;
  });

  if (sortBy === "price-low") filteredFoods.sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") filteredFoods.sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filteredFoods.sort((a, b) => b.rating - a.rating);

  function selectCategory(category) {
    setSearchParams(category === "All" ? {} : { category });
  }

  function resetFilters() {
    setSearch("");
    setFoodType("All");
    setSortBy("default");
    setSearchParams({});
  }

  function handleAdd(food) {
    addToCart(food);
    toast.success(`${food.name} added to cart!`);
  }

  return (
    <main>
      <section className="menu-banner">
        <div className="container text-center">
          <span>FRESH & DELICIOUS</span>
          <h1>Explore Our Menu</h1>
          <p>Discover delicious food for every craving.</p>
        </div>
      </section>

      <section className="container py-5">
        <div className="menu-search">
          <Search size={22} />
          <input type="search" placeholder="Search your favourite food..." value={search} onChange={e => setSearch(e.target.value)} aria-label="Search food" />
        </div>

        <div className="menu-categories">
          <button className={`category-filter ${selectedCategory === "All" ? "active" : ""}`} onClick={() => selectCategory("All")}>All</button>
          {categories.map(category => (
            <button key={category.name} className={`category-filter ${selectedCategory === category.name ? "active" : ""}`} onClick={() => selectCategory(category.name)}>
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        <div className="menu-filter-bar">
          <div className="d-flex align-items-center gap-2">
            <SlidersHorizontal size={19} />
            <strong>Filters</strong>
          </div>
          <select className="form-select" value={foodType} onChange={e => setFoodType(e.target.value)} aria-label="Food type">
            <option value="All">All Food Types</option>
            <option value="Veg">Veg Only</option>
            <option value="Non-Veg">Non-Veg Only</option>
          </select>
          <select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)} aria-label="Sort food">
            <option value="default">Default Sorting</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
          <button className="btn reset-filter-btn" onClick={resetFilters}>Reset</button>
        </div>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading delicious food...</p>
          </div>
        )}

        {!loading && error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <>
            <div className="menu-results mb-4">Showing {filteredFoods.length} food items</div>
            {filteredFoods.length > 0 ? (
              <div className="row g-4">
                {filteredFoods.map(food => (
                  <div className="col-sm-6 col-lg-4 col-xl-3" key={food.id}>
                    <FoodCard food={food} onAdd={handleAdd} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-menu text-center">
                <Utensils size={50} />
                <h3>No food items found</h3>
                <p>Try another search or change your filters.</p>
                <button className="btn food-btn" onClick={resetFilters}>Clear Filters</button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
export default Menu;
