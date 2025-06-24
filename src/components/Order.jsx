import datas from "../../data.json";

export default function Order() {
  const dataOrder = datas.map((data) => {
    return (
      <Order img={data.image.thumbnail} name={data.name} price={data.price} />
    );
  });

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
