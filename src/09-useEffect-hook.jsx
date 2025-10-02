import { useEffect, useState } from "react";

function UseEffectHook() {
  const [datosFormulario, setDatosFormulario] = useState({
    nombre: "",
    email: "",
  });

  function textChangedHandler({ target: { name, value } }) {
    const nuevosDatos = { ...datosFormulario };
    nuevosDatos[name] = value;
    setDatosFormulario(nuevosDatos);
  }

  useEffect(() => {
    document.title = datosFormulario.nombre;
  }, [datosFormulario]);

  return (
    <>
      <h3>Componente que usa el Hook useEffect</h3>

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

export default UseEffectHook;
