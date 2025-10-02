import { useState } from "react";

function FormularioMultiplesEntradas() {
  const [datosFormulario, setDatosFormulario] = useState({
    nombre: "",
    email: "",
  });

  function textChangedHandler({ target: { name, value } }) {
    const nuevosDatos = { ...datosFormulario };
    nuevosDatos[name] = value;
    setDatosFormulario(nuevosDatos);
  }

  return (
    <>
      <h3>
        Componente con multiples entradas controladas y un objeto de estado
      </h3>

      <div className="mb-3">
        <label htmlFor="nombre" className="form-label">
          Teclea un Nombre
        </label>
        <input
          type="text"
          name="nombre"
          className="form-control"
          placeholder="Ingresa un nombre"
          value={datosFormulario.nombre}
          onChange={textChangedHandler}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Teclea un Email
        </label>
        <input
          type="email"
          name="email"
          className="form-control"
          placeholder="Ingresa un email"
          value={datosFormulario.email}
          onChange={textChangedHandler}
        />
      </div>

      <p className="text-info">
        <strong>
          {datosFormulario.nombre
            ? datosFormulario.nombre
            : "Esperando el nombre"}
        </strong>
      </p>
      <p className="text-info">
        <strong>
          {datosFormulario.email ? datosFormulario.email : "Esperando el email"}
        </strong>
      </p>
    </>
  );
}

export default FormularioMultiplesEntradas;
