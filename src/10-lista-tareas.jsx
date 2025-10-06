import { useState } from "react";

export default function ListaTareas() {
  const [listaTareas, setListaTareas] = useState([]);
  const [tarea, setTarea] = useState("");

  function eliminarTarea(id) {
    console.log(id);

    const nuevaTListaTareas = listaTareas.filter((tarea) => tarea.id !== id);

    setListaTareas(nuevaTListaTareas);
  }

  function onDescripcionTextChanged({ target: { value } }) {
    setTarea(value);
  }

  function crearNuevaTarea() {
    if (tarea.trim() === "") {
      return;
    }

    const nuevaTarea = { id: Date.now(), descripcion: tarea };

    const nuevaTListaTareas = [...listaTareas, nuevaTarea];
    console.log(nuevaTListaTareas);
    
    setListaTareas(nuevaTListaTareas);
    setTarea("");
  }

  return (
    <>
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">To Do List</h5>

          <div className="mb-3 row">
            <div className="col-auto">
              <label htmlFor="descripcion" className="form-label">
                Teclea una Tarea
              </label>
            </div>
            <div className="col-6">
              <input
                type="text"
                name="descripcion"
                className="form-control"
                placeholder="Ingresa un descripcion"
                value={tarea}
                onChange={onDescripcionTextChanged}
              />
            </div>
            <div className="col-auto">
              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={crearNuevaTarea}
              >
                Agregar
              </button>
            </div>
          </div>

          <ul className="list-group list-group-flush">
            {listaTareas.length === 0 ? (
              <li className="list-group-item text-center">
                <strong>Sin tarèas pendientes</strong>
              </li>
            ) : (
              listaTareas.map((t) => (
                <li key={t.id} className="list-group-item">
                  <button
                    onClick={() => eliminarTarea(t.id)}
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                  >
                    x
                  </button>
                  {"  "}
                  {t.descripcion}
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </>
  );
}
