import { Fragment } from "react";

import ComponenteSimple from "./01-commponente-simple";
import ComponenteConProps from "./02-componente-props";
import ComponenteConPropsYChildren from "./03-componente-prop-children";
import DataChildToParent from "./04-data-child-to-parent";
import UseStateHook from "./05-useState-hook";
import OcultarElementos from "./06-ocultar-elementos";
import ComponenteEntradaControlada from "./07-componente-entrada-controlada";
import FormularioMultiplesEntradas from "./08-formulario-multiple-entrada";
import UseEffectHook from "./09-useEffect-hook";
import ListaTareas from "./10-lista-tareas";

function App() {
  function onClick() {
    console.log("Me diste click");
  }

  return (
    <>
      <div className="container">
        <h1>Taller de React con gemini</h1>

        <ComponenteSimple></ComponenteSimple>
        <hr />
        <ComponenteConProps parametro={"Valor desde App"}></ComponenteConProps>
        <hr />
        <ComponenteConPropsYChildren parametro={"Otro valor desde App"}>
          <p>
            Children desde la App: Lorem ipsum, dolor sit amet consectetur
            adipisicing elit. Nihil, dolorem possimus! Praesentium iusto
            reiciendis itaque nobis asperiores hic expedita distinctio cumque.
            Ipsam eveniet neque consequatur illo fuga iusto ad saepe?
          </p>
        </ComponenteConPropsYChildren>
        <hr />
        <DataChildToParent manejadorOnClick={onClick}></DataChildToParent>
        <hr />
        <UseStateHook></UseStateHook>
        <hr />
        <OcultarElementos></OcultarElementos>
        <hr />
        <ComponenteEntradaControlada></ComponenteEntradaControlada>
        <hr />
        <FormularioMultiplesEntradas></FormularioMultiplesEntradas>
        <hr />
        <UseEffectHook></UseEffectHook>
        <hr />
        <ListaTareas></ListaTareas>
      </div>
    </>
  );
}

export default App;
