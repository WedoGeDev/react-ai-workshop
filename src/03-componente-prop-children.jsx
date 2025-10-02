import { Fragment } from "react";

function ComponenteConPropsYChildren({ parametro, children }) {
  return (
    <>
      <h3>Este es un componente con props y children.</h3>
      <p className="text-primary">{parametro}</p>
      {children}
    </>
  );
}

export default ComponenteConPropsYChildren;
