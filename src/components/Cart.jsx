import empty_cart from "../../public/assets/images/illustration-empty-cart.svg";
import remove from "../../public/assets/images/icon-remove-item.svg";
import carbon from "../../public/assets/images/icon-carbon-neutral.svg";
import React from "react";

// Regroupe les produits identiques et compte la quantité
function groupCartItems(items) {
  const grouped = {};
  items.forEach((item) => {
    if (grouped[item.name]) {
      grouped[item.name].quantity += 1;
    } else {
      grouped[item.name] = { ...item, quantity: 1 };
    }
  });
  return Object.values(grouped);
}

export default function Cart({ cartItems }) {
  const groupedItems = groupCartItems(cartItems);

  // Calcul du total
  const orderTotal = groupedItems.reduce(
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
            {groupedItems.map((item, idx) => (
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
                <img className="icon-remove" src={remove} alt="icon remove" />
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
