import AddCart from "../../public/assets/images/icon-add-to-cart.svg";
import plus from "../../public/assets/images/icon-increment-quantity.svg";
import minus from "../../public/assets/images/icon-decrement-quantity.svg";

import React from "react";

export default function Product(props) {
  let [count, setCount] = React.useState(1);
  const [show, setShow] = React.useState(false);
  const [isActive, setActive] = React.useState(false);

  function increment() {
    setCount((prevCount) => prevCount + 1);
  }
  function decrement() {
    setCount((prevCount) => prevCount - 1);
  }

  function handleShow() {
    setShow(true);
    setActive(true);
  }

  return (
    <div className="product">
      <div className="add-dessert">
        <img
          className={`dessert ${isActive ? "active" : ""}`}
          src={props.image}
          alt="dessert"
        />

        <button
          onClick={() => {
            props.onAddToCart();
            handleShow();
          }}
          className="buttonAddCart"
          type="button"
        >
          <img src={AddCart} alt="icon add cart" />
          Add to Cart
        </button>

        {show && (
          <div className="buttons-hide">
            <button onClick={decrement} type="button">
              <img src={minus} alt="icon increment" />
            </button>
            <p>{count}</p>
            <button onClick={increment} type="button">
              <img src={plus} alt="icon increment" />
            </button>
          </div>
        )}
      </div>

      <span className="category">{props.category}</span>
      <p className="name">{props.name} </p>
      <p className="price">${props.price}</p>
    </div>
  );
}
