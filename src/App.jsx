import React from "react";
import Product from "./components/Product.jsx";
import Cart from "./components/Cart.jsx";
import datas from "../data.json";
import "./App.css";

function App() {
  const [cartItems, setCartItems] = React.useState([]);

  function handleAddToCart(product) {
    setCartItems((prev) => [...prev, product]);
  }

  const dataElement = datas.map((data) => {
    return (
      <Product
        image={data.image.mobile}
        name={data.name}
        category={data.category}
        price={data.price}
        onAddToCart={() => handleAddToCart(data)}
      />
    );
  });

  return (
    <div className="content">
      <div className="content-products">
        <h1>Desserts</h1>
        <main>{dataElement}</main>
      </div>

      <Cart cartItems={cartItems} />
    </div>
  );
}

export default App;
