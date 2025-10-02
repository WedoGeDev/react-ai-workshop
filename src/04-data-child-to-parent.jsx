import { Fragment } from "react";

function DataChildToParent({ manejadorOnClick }) {
  return (
    <>
      <h3>Comunicar datos desde un componente hijo al padre</h3>
      <button className="btn btn-outline-primary" onClick={manejadorOnClick}>
        Dame click y observa la consola
      </button>
    </>
  );
}

export default DataChildToParent;
