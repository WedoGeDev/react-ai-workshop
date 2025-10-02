import { useState } from "react";

function OcultarElementos() {
  const [visible, setVisible] = useState(false);

  function toggleVisible() {
    setVisible(!visible);
  }

  return (
    <>
      <h3>Ocultar elementos usando el estado del componente</h3>
      <button
        type="button"
        className="btn btn-outline-primary"
        onClick={toggleVisible}
      >
        {visible ? "Ocultar Elemento" : "Mostrar Elemento"}
      </button>
      {visible && (
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut nulla
          natus numquam nisi veritatis autem maiores placeat, earum optio,
          corrupti nesciunt eveniet saepe omnis fugiat quis cumque, delectus
          impedit ducimus!
        </p>
      )}
    </>
  );
}

export default OcultarElementos;
