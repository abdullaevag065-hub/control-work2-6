import useOrderStore from "../store/useOrderStore";

function MyOrders() {
  const { myOrders, removeOrder, clearOrders } = useOrderStore();

  return (
    <div className="section">
      <h2>Мои заказы ({myOrders.length})</h2>

      <button
        className="clear"
        onClick={() => {
          if (window.confirm("Очистить все заказы?")) {
            clearOrders();
          }
        }}
        disabled={myOrders.length === 0}
      >
        Очистить всё
      </button>

      {myOrders.length === 0 ? (
        <p>У вас пока нет выбранных заказов</p>
      ) : (
        myOrders.map((order) => (
          <div className="order" key={order.id}>
            <h3>{order.title}</h3>

            <button
              className="remove"
              onClick={() => removeOrder(order.id)}
            >
              Отказаться
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;