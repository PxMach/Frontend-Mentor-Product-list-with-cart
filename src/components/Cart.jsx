import empty_cart from "../../public/assets/images/illustration-empty-cart.svg";
import React from "react";

export default function Cart({ cartItems }) {
  return (
    <div className="cart">
      <h2> Your Cart ({cartItems.length}) </h2>
      <div className="box-items">
        {cartItems.length === 0 ? (
          <>
            <img src={empty_cart} alt="illustration empty cart" />
            <p>Your added items will appear here</p>
          </>
        ) : (
          <ul>
            {cartItems.map((item, idx) => (
              <li key={idx}>
                {item.name} - ${item.price}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
