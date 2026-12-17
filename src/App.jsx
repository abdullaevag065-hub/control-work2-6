import AllOrders from "./components/AllOrders";
import MyOrders from "./components/MyOrders";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Фриланс-биржа</h1>

      <div className="content">
        <AllOrders />
        <MyOrders />
      </div>
    </div>
  );
}

export default App;