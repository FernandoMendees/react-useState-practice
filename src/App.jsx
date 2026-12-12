import { useState } from "react";
import StockCard from "./components/StockCard";
import StockControlers from "./components/StockControlers";

import { addStock, removeStock, resetStock } from "./utils/stockActions";

function App() {
  const [stock, setStock] = useState(0)
  
  const heandleAdd = ()=> {
    setStock(addStock);
  }

  const heandleRemove = ()=> {
    setStock(removeStock);
  }

  const heandleReset = ()=> {
    setStock(resetStock);
  }

  return (
    <div className="div-app">
      <div className="stock-menu">
        <StockCard amount={stock}/>
        <StockControlers onAdd={heandleAdd} onRemove={heandleRemove} onReset={heandleReset}/>
      </div>
    </div>
  )
}

export default App