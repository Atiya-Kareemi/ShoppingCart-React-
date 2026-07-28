import react, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import Sidebar from "./components/Sidebar";
import CartPage from "./components/CartPage";

const Cart = () => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      // check if item already exists in cart
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        // increase quantity instead of adding duplicate
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        // add new item with quantity 1
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };
const onIncrease = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const onDecrease = (productId) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const onRemove = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
};

const onClearCart = () => {
    setCartItems([]);
};

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);
  console.log(cartItems);

    if (showCart) {
    return (
      <CartPage
        cartItems={cartItems}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
        onRemove={onRemove}
        onClearCart={onClearCart}
        onClose={() => setShowCart(false)}
      />
    );
  }

  
  return (
    <div className="products-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-section">
          <h3>Search</h3>
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
          />
        </div>

        <div className="sidebar-section">
          <h3>Categories</h3>
          <ul className="category-list">
            <li className="active">All Products</li>
            <li>Beauty</li>
            <li>Fregrance</li>
            <li>Grocery</li>
          </ul>
        </div>
      </div>

      {/* Main Content */}
      <div className="products-main">
        <div className="products-header">
          <div>
            <h1>Our Products</h1>
          </div>
          <button
            className="cart-button"
            onClick={() => setShowCart(true)}
          >
            <span className="cart-icon">🛒</span>
            <span className="cart-text">Cart</span>
            {cartItems.reduce((total, item) => total + item.quantity, 0)}
          </button>
        </div>

  

        <div className="products-grid">
          {/* Map Product Cards */}
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addtoCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cart;
