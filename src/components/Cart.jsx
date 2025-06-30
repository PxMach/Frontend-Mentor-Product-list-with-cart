import empty_cart from "../../public/assets/images/illustration-empty-cart.svg";
import remove from "../../public/assets/images/icon-remove-item.svg";
import carbon from "../../public/assets/images/icon-carbon-neutral.svg";
import React from "react";

export default function Cart({ cartItems, removeFromCart }) {
  // Calcul du total
  const orderTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Your Cart ({cartItems.length})</h2>
      <div className="box-items">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <img src={empty_cart} alt="illustration empty cart" />
            <p>Your added items will appear here</p>
          </div>
        ) : (
          <div>
            {cartItems.map((item, idx) => (
              <div className="cart-item" key={idx}>
                <div>
                  <p className="item-name">{item.name}</p>
                  <div className="item-details">
                    <p className="item-quantity">{item.quantity}x</p>{" "}
                    <p className="item-price">@ ${item.price}</p>
                    <p className="item-price-total">
                      ${item.price * item.quantity}
                    </p>
                  </div>
                </div>
                <img
                  className="icon-remove"
                  src={remove}
                  alt="icon remove"
                  onClick={() => removeFromCart(item.name)}
                />
              </div>
            ))}

            <div className="order-total">
              <p>Order Total</p>
              <p>${orderTotal}</p>
            </div>
            <div className="order-confirmation">
              <p className="carbon-neutral">
                <img src={carbon} alt="icon carbon" />
                This is a <span>carbon-neutral</span> delivery
              </p>
              <button className="btn-confirm">Confirm Order</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
