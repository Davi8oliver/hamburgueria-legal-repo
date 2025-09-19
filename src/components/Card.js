import React from "react";
import "./Card.css";

export default function Card({ name, desc, img, preco, addList }) {
  return (
    <div className="card">
      <img src={img} alt={name} />
      <h3>{name}</h3>
      {desc && <p>{desc}</p>}
      <p className="price">R$ {preco.toFixed(2)}</p>
      <button onClick={() => addList({ name, preco })}>
        Adicionar ao Carrinho
      </button>
    </div>
  );
}
