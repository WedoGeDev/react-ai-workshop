import { useState } from "react";

function ComponenteEntradaControlada() {
  const [nombre, setNombre] = useState("");

  function textChangedHandler(event) {
    setNombre(event.target.value);
  }

  return (
    <>
      <h3>Componente de entrada controlada</h3>
      <div className="mb-3">
        <label htmlFor="nombre" className="form-label">
          Teclea un Nombre
        </label>
        <input
          type="text"
          name="nombre"
          className="form-control"
          placeholder="Ingresa un nombre"
          value={nombre}
          onChange={textChangedHandler}
        />
        <p className="text-primary">
          <strong>
            {nombre ? nombre : "Debes teclear un nombre en el cuadro de texto"}
          </strong>
        </p>
      </div>
    </>
  );
}

export default ComponenteEntradaControlada;
