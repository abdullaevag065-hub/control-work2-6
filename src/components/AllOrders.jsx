import { useQuery } from "@tanstack/react-query";
import useOrderStore from "../store/useOrderStore";

function AllOrders() {
  const { myOrders, addOrder } = useOrderStore();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=15"
      );

      if (!response.ok) {
        throw new Error("Ошибка");
      }

      return response.json();
    },
  });

  if (isLoading) return <h3>Загрузка...</h3>;

  if (isError) {
    return (
      <div>
        <h3>Ошибка загрузки данных</h3>
        <button onClick={() => refetch()}>Повторить</button>
      </div>
    );
  }

  return (
    <div className="section">
      <h2>Все заказы ({data.length})</h2>

      {data.map((order) => {
        const selected = myOrders.some(
          (item) => item.id === order.id
        );

        return (
          <div className="order" key={order.id}>
            <h3>{order.title}</h3>

            <button
              disabled={selected}
              onClick={() => addOrder(order)}
            >
              {selected ? "Уже выбрано" : "Взять в работу"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default AllOrders;