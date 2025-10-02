import { Fragment } from "react";

function ComponenteConProps({ parametro = "" }) {
  return (
    <>
      <h3>
        Éste es un componente con propiedades, Valor del parámetro:{" "}
        <span className="text-primary">{parametro}</span>
      </h3>
    </>
  );
}

export default ComponenteConProps;
