
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, Clock, ChefHat } from "lucide-react";
import toast from "react-hot-toast";
import { categories } from "../data/foods";
import FoodCard from "../components/FoodCard";
import { getFoods } from "../services/foodService";
import { useCart } from "../context/CartContext";

function Home() {
  const [foods, setFoods] = useState([]);
  const [foodLoading, setFoodLoading] = useState(true);
  const [foodError, setFoodError] = useState("");
  const { addToCart } = useCart();

  function handleAdd(food) {
    addToCart(food);
    toast.success(`${food.name} added to cart!`);
  }

  useEffect(() => {
    async function loadPopularFoods() {
      try {
        const data = await getFoods();
        setFoods(data.filter(food => food.isAvailable));
      } catch (error) {
        console.error(error);
        setFoodError("Unable to load popular dishes.");
      } finally {
        setFoodLoading(false);
      }
    }
    loadPopularFoods();
  }, []);

  const services = [
    { icon: <Truck size={32} />, title: "Fast Delivery", text: "Fresh food delivered to your doorstep." },
    { icon: <ChefHat size={32} />, title: "Freshly Prepared", text: "Delicious meals made with quality ingredients." },
    { icon: <ShieldCheck size={32} />, title: "Easy Ordering", text: "Simple and convenient ordering experience." },
    { icon: <Clock size={32} />, title: "Order Tracking", text: "Stay updated with your order status." },
  ];

  return (
    <main>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <span className="hero-tag">🍴 Fresh Food, Happy Mood</span>
              <h1>Delicious Food,<br /><span>Delivered to You.</span></h1>
              <p>Discover your favourite meals, explore delicious dishes and enjoy a simple food ordering experience with FoodExpress.</p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/menu" className="btn food-btn hero-btn">Order Now <ArrowRight size={20} /></Link>
                <a href="#categories" className="btn outline-food-btn hero-btn">Explore Categories</a>
              </div>
              <div className="hero-stats">
                <div><strong>7</strong><span>Food Categories</span></div>
                <div><strong>Fresh</strong><span>Food Selection</span></div>
                <div><strong>Easy</strong><span>Online Ordering</span></div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image-wrapper">
                <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&auto=format&fit=crop" alt="Delicious burger" className="hero-image" />
                <div className="hero-floating-card">
                  <span>🍔</span>
                  <div>
                    <strong>Fresh & Delicious</strong>
                    <small>Made for your cravings</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" id="categories">
        <div className="container">
          <div className="section-heading text-center">
            <span>EXPLORE OUR MENU</span>
            <h2>What's on your mind?</h2>
            <p>Choose from your favourite food categories.</p>
          </div>
          <div className="category-grid">
            {categories.map(category => (
              <Link to={`/menu?category=${encodeURIComponent(category.name)}`} className="category-card" key={category.name}>
                <div className="category-icon">{category.icon}</div>
                <h6>{category.name}</h6>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding popular-section">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4">
            <div className="section-heading mb-0">
              <span>OUR SPECIALITIES</span>
              <h2>Popular Dishes</h2>
              <p>Discover some of our delicious favourites.</p>
            </div>
            <Link to="/menu" className="view-all-link">View Full Menu <ArrowRight size={18} /></Link>
          </div>
          {foodLoading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-warning" />
              <p className="mt-3">Loading popular dishes...</p>
            </div>
          ) : foodError ? (
            <p className="text-danger text-center">{foodError}</p>
          ) : foods.length === 0 ? (
            <p className="text-center">No food items available.</p>
          ) : (
            <div className="row g-4">
              {foods.slice(0, 4).map(food => (
                <div className="col-sm-6 col-lg-3" key={food.id}>
                  <FoodCard food={food} onAdd={handleAdd} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-heading text-center">
            <span>WHY FOODEXPRESS?</span>
            <h2>Good Food. Great Experience.</h2>
            <p>Everything you need for a convenient food order.</p>
          </div>
          <div className="row g-4">
            {services.map(service => (
              <div className="col-sm-6 col-lg-3" key={service.title}>
                <div className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <h5>{service.title}</h5>
                  <p>{service.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mb-5">
        <div className="cta-section text-center">
          <h2>Feeling Hungry?</h2>
          <p>Your next favourite meal is just a click away.</p>
          <Link to="/menu" className="btn cta-btn">Explore Our Menu <ArrowRight size={19} /></Link>
        </div>
      </section>
    </main>
  );
}
export default Home;
