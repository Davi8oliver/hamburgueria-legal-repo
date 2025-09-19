import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";

function App() {
  const [List, setList] = useState([]);
  const [Popup, setPopup] = useState(false);
  const [total, setTotal] = useState(0);

  const addList = (item) => {
    setList([...List, item]);
  };

  const finalizar = () => {
    const som = List.reduce((a, item) => a + item.preco, 0);
    setTotal(som);
    setPopup(true);
    setList([]);
  };

  return (
    <div className="App">
      <Navbar />
      <main>
        <h1>Hamburgueria Legal</h1>
        <Menu addList={addList} />

        <h2>Carrinho</h2>
        {List.length === 0 ? (
          <p>Seu carrinho está vazio</p>
        ) : (
          <div>
            <ul>
              {List.map((item, index) => (
                <li key={index}>
                  {item.name} - R$ {item.preco.toFixed(2)}
                </li>
              ))}
            </ul>
            <button onClick={finalizar}>Finalizar compra</button>
          </div>
        )}
      </main>

      {Popup && (
        <div className="popup">
          <div className="popup-content">
            <h3>Compra finalizada com sucesso!!!</h3>
            <p>Valor total: R$ {total.toFixed(2)}</p>
            <p>Obrigado por comprar na Hamburgueria Legal :)</p>
            <button onClick={() => setPopup(false)}>Fechar</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
