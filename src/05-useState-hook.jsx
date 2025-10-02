import { useState } from "react";

function UseStateHook() {
  const [contador, setContador] = useState(0);

  function incrementarContador() {
    setContador(contador + 1);
  }

  return (
    <>
      <h3>Componente que usa el Hook useState</h3>
      <p>
        Valor del Contador: <strong className="text-primary">{contador}</strong>
      </p>
      <button className="btn btn-outline-primary" onClick={incrementarContador}>
        Incrementar Contador
      </button>
    </>
  );
}

export default UseStateHook;
