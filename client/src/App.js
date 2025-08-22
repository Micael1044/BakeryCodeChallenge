// client/src/App.js
import { useState } from "react";
import Home from "./pages/home/Home";
import Sucess from "./pages/success/Sucess";
import Orders from "./pages/orders/Orders";

function App() {

  const [showPage, setShowPage] = useState(0);

  return (
    < >
      {showPage === 0 ?
        <Home onSubmit={() => setShowPage(2)} onPreviousOrders={() => setShowPage(1)}/>
        : showPage === 1 ?
          <Orders onNewOrder={() => setShowPage(0)} /> :
          <Sucess onNewOrder={() => setShowPage(0)} />

      }



    </>
  );
}

export default App;