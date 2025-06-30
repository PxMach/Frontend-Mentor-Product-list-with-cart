import datas from "../../data.json";
import React from "react";

function OrderItem({ img, name, price }) {
  return (
    <div className="order-item">
      <img src={img} alt={name} />
      <span>{name}</span>
      <span>${price}</span>
    </div>
  );
}

export default function Order() {
  const dataOrder = datas.map((data) => (
    <OrderItem key={data.name} img={data.image.thumbnail} name={data.name} price={data.price} />
  ));

  return (
    <div className="order">
      <h2 className="title-order">Order Confirmed</h2>
      <p>We hope you enjoy your food!</p>

      <div className="order-list">
        <div>{dataOrder}</div>
        <div>
          <p>Order Total</p>
          <p>$</p>
        </div>
      </div>

      <button type="button">Start New Order</button>
    </div>
  );
}
