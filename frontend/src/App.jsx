import { useState } from "react";
import "./App.css";

function App() {
  const products = [
  {
    id: 1,
    name: "Mechanical Keyboard",
    category: "Keyboards",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Gaming Mouse",
    category: "Mouse",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Wireless Headset",
    category: "Audio",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "4K Monitor",
    category: "Monitors",
    price: 299.99,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Laptop Stand",
    category: "Accessories",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "USB-C Hub",
    category: "Accessories",
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    name: "Gaming Chair",
    category: "Furniture",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    name: "HD Webcam",
    category: "Accessories",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    name: "Studio Microphone",
    category: "Audio",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    name: "RGB Desk Lamp",
    category: "Accessories",
    price: 44.99,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 11,
    name: "Ultrawide Monitor",
    category: "Monitors",
    price: 399.99,
    image:
      "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    name: "Desk Mat",
    category: "Accessories",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1616628182508-04f0f0b3f7b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 13,
    name: "Wireless Keyboard",
    category: "Keyboards",
    price: 69.99,
    image:
      "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 14,
    name: "Noise Cancelling Headphones",
    category: "Audio",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 15,
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 249.99,
    image:
      "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=900&q=80",
  },
];

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(products.map((product) => product.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  function addToCart(product) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function increaseQuantity(id) {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">
          GearHub
        </a>

        <div className="nav-links">
          <a href="#products">Products</a>
          <a href="#cart">Cart ({cartCount})</a>
        </div>
      </nav>

      <section className="promo">
        <div>
          <p className="tag">Tech Accessories Store</p>
          <h1>Shop premium gear for your setup.</h1>
          <p>
            Keyboards, mice, monitors, audio gear, and desk accessories for
            developers, gamers, and creators.
          </p>
        </div>

        <a href="#products" className="promo-button">
          Shop Now
        </a>
      </section>

      <section id="products" className="store-layout">
        <aside className="sidebar">
          <h2>Products</h2>
          <p>{filteredProducts.length} items found</p>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="sidebar-note">
            <h3>Store Features</h3>
            <p>Search products, filter categories, manage cart items, and calculate totals.</p>
          </div>
        </aside>

        <section className="products-area">
          <div className="products-header">
            <div>
              <p className="tag">Featured Gear</p>
              <h2>Available Products</h2>
            </div>
          </div>

          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="product-info">
                    <span>{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>${product.price.toFixed(2)}</p>

                    <button onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <p className="empty-message">No products found.</p>
            )}
          </div>
        </section>
      </section>

      <section id="cart" className="cart-section">
        <div className="cart-title">
          <p className="tag">Cart</p>
          <h2>Your Cart</h2>
        </div>

        {cart.length === 0 ? (
          <p className="empty-message">Your cart is empty.</p>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-details">
                    <h3>{item.name}</h3>
                    <p>${item.price.toFixed(2)}</p>

                    <div className="quantity-controls">
                      <button onClick={() => decreaseQuantity(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item.id)}>+</button>
                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Items</span>
                <span>{cartCount}</span>
              </div>

              <div className="summary-row total">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

              <button className="checkout-btn">Checkout</button>
            </div>
          </div>
        )}
      </section>

      <footer>
        <p>© 2026 GearHub. Frontend ecommerce project built with React.</p>
      </footer>
    </main>
  );
}

export default App;