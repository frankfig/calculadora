import React, { useState } from "react";

export default function Calculadora() {
  const [entrada, setEntrada] = useState("");

 
  const manejarClick = (valor) => {
    setEntrada(entrada + valor);
  };

 
  const calcular = () => {
    try {
      setEntrada(eval(entrada).toString()); 
    } catch {
      setEntrada("Error");
    }
  };
 
  const limpiar = () => {
    setEntrada("");
  };

  return (
    <div style={estilos.contenedor}>
      <div style={estilos.pantalla}>{entrada || "0"}</div>
      <div style={estilos.botones}>
        <button onClick={limpiar}>C</button>
        <button onClick={() => manejarClick("/")}>/</button>
        <button onClick={() => manejarClick("*")}>*</button>
        <button onClick={() => manejarClick("-")}>-</button>

        <button onClick={() => manejarClick("7")}>7</button>
        <button onClick={() => manejarClick("8")}>8</button>
        <button onClick={() => manejarClick("9")}>9</button>
        <button onClick={() => manejarClick("+")}>+</button>

        <button onClick={() => manejarClick("4")}>4</button>
        <button onClick={() => manejarClick("5")}>5</button>
        <button onClick={() => manejarClick("6")}>6</button>
        <button onClick={calcular}>=</button>

        <button onClick={() => manejarClick("1")}>1</button>
        <button onClick={() => manejarClick("2")}>2</button>
        <button onClick={() => manejarClick("3")}>3</button>
        <button onClick={() => manejarClick("0")}>0</button>
        <button onClick={() => manejarClick(".")}>.</button>
      </div>
    </div>
  );
}

 
const estilos = {
  contenedor: {
    width: "250px",
    margin: "50px auto",
    border: "2px solid  ",
    borderRadius: "10px",
    padding: "10px",
    textAlign: "center",
    background: "#ee0d0dff",
  },
  pantalla: {
     
    color: "#fff",
    fontSize: "24px",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
    textAlign: "right",
  },
  botones: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px",
  },
};
