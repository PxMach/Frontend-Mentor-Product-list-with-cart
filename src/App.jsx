import React from "react";
import Product from "./components/Product.jsx";
import Cart from "./components/Cart.jsx";
import datas from "../data.json";
import "./App.css";

function App() {
  // On crée un état pour chaque produit : { name, count, show }
  const [productsState, setProductsState] = React.useState(
    datas.map((data) => ({
      name: data.name,
      count: 1,
      show: false,
    }))
  );

  // État du panier : [{ name, price, quantity, ... }]
  const [cartItems, setCartItems] = React.useState([]);

  // Affiche les boutons pour un produit et ajoute au panier (ou met à jour la quantité)
  function handleShow(index) {
    setProductsState((prev) =>
      prev.map((prod, i) => (i === index ? { ...prod, show: true } : prod))
    );
    // Ajoute le produit au panier avec quantité 1 (ou l'incrémente si déjà présent)
    const product = datas[index];
    setCartItems((prev) => {
      const exists = prev.find((item) => item.name === product.name);
      if (exists) {
        return prev.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prev,
          {
            ...product,
            name: product.name,
            price: product.price,
            quantity: 1,
          },
        ];
      }
    });
  }

  // Incrémente la quantité dans productsState ET dans le panier si déjà présent
  function increment(index) {
    setProductsState((prev) =>
      prev.map((prod, i) =>
        i === index ? { ...prod, count: prod.count + 1 } : prod
      )
    );
    const product = datas[index];
    setCartItems((prev) =>
      prev.map((item) =>
        item.name === product.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // Décrémente la quantité dans productsState ET dans le panier si déjà présent
  function decrement(index) {
    setProductsState((prev) =>
      prev.map((prod, i) => {
        if (i === index) {
          if (prod.count > 1) {
            return { ...prod, count: prod.count - 1 };
          } else if (prod.count === 1) {
            // Si on atteint 0, on cache les boutons
            return { ...prod, show: false, count: 1 };
          }
        }
        return prod;
      })
    );
    const product = datas[index];
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Supprime un article du panier selon son nom
  function removeFromCart(name) {
    setCartItems((prev) => prev.filter((item) => item.name !== name));
  }

  const dataElement = datas.map((data, index) => (
    <Product
      key={data.name}
      image={data.image.mobile}
      name={data.name}
      category={data.category}
      price={data.price}
      count={productsState[index].count}
      show={productsState[index].show}
      handleShow={() => handleShow(index)}
      increment={() => increment(index)}
      decrement={() => decrement(index)}
    />
  ));

  return (
    <div className="content">
      <div className="content-products">
        <h1>Desserts</h1>
        <main>{dataElement}</main>
      </div>
      <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
    </div>
  );
}

export default App;
