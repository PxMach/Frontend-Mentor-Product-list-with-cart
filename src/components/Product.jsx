import AddCart from "../../public/assets/images/icon-add-to-cart.svg";
import plus from "../../public/assets/images/icon-increment-quantity.svg";
import minus from "../../public/assets/images/icon-decrement-quantity.svg";
import React from "react";

export default function Product(props) {
  return (
    <div className="product">
      <div className="add-dessert">
        <img
          className={`dessert ${props.show ? "active" : ""}`}
          src={props.image}
          alt="dessert"
        />

        {!props.show && (
          <button
            onClick={props.handleShow}
            className="buttonAddCart"
            type="button"
          >
            <img src={AddCart} alt="icon add cart" />
            Add to Cart
          </button>
        )}
      </div>
      {props.show && (
        <div className="buttons-hide">
          <button onClick={props.decrement} type="button">
            <img src={minus} alt="icon decrement" />
          </button>
          <p>{props.count}</p>
          <button onClick={props.increment} type="button">
            <img src={plus} alt="icon increment" />
          </button>
        </div>
      )}
      <span className="category">{props.category}</span>
      <p className="name">{props.name} </p>
      <p className="price">${props.price}</p>
    </div>
  );
}
