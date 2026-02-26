import { useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";

export default function Especialidades() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ nombre: "", descripcion: "" });
  const [edit, setEdit] = useState(null);
  const [loading, setLoading] = useState(false);
  const { fetchDataBackend } = useFetch();

  useEffect(() => {
    cargarEspecialidades();
  }, []);

  const cargarEspecialidades = async () => {
    setLoading(true);
    const result = await fetchDataBackend("/especialidades");
    if (result?.ok) {
      setItems(result.data || []);
    }
    setLoading(false);
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => {
    setForm({ nombre: "", descripcion: "" });
    setEdit(null);
  };

  const guardar = async (e) => {
    e.preventDefault();
    if (!form.nombre) return;

    setLoading(true);
    let result;
    if (edit) {
      result = await fetchDataBackend(`/especialidades/${edit}`, form, "PUT");
      if (result?.ok) {
        setItems(items.map((i) => (i._id === edit ? result.data : i)));
      }
    } else {
      result = await fetchDataBackend("/especialidades", form, "POST");
      if (result?.ok) {
        setItems([...items, result.data]);
      }
    }
    setLoading(false);
    if (result?.ok) reset();
  };

  const editar = (id) => {
    const i = items.find((x) => x._id === id);
    setForm(i);
    setEdit(id);
  };

  const eliminar = async (id) => {
    if (confirm("¿Está seguro que desea eliminar esta especialidad?")) {
      setLoading(true);
      const result = await fetchDataBackend(`/especialidades/${id}`, null, "DELETE");
      if (result?.ok) {
        setItems(items.filter((i) => i._id !== id));
      }
      setLoading(false);
    }
  };

  return (
    <section className="hospital-card">
      <h3 className="hospital-card__title">Gestión de Especialidades</h3>
      <form onSubmit={guardar} className="hospital-form hospital-form--grid-2 mb-6">
        <input
          name="nombre"
          value={form.nombre}
          onChange={onChange}
          placeholder="Nombre de la especialidad"
          className="hospital-input"
          required
        />
        <input
          name="descripcion"
          value={form.descripcion}
          onChange={onChange}
          placeholder="Descripción"
          className="hospital-input"
        />
        <div className="hospital-form__actions col-span-2">
          <button
            type="button"
            onClick={reset}
            className="hospital-btn hospital-btn--secondary"
            disabled={loading}
          >
            Nuevo
          </button>
          <button
            type="submit"
            className="hospital-btn hospital-btn--primary"
            disabled={loading}
          >
            {edit ? "Actualizar" : "Guardar"}
          </button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="hospital-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && items.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center py-6 text-[var(--hospital-secondary)]">
                  Cargando...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center py-6 text-[var(--hospital-text)]">
                  No hay especialidades registradas
                </td>
              </tr>
            ) : (
              items.map((e) => (
                <tr key={e._id}>
                  <td>{e.nombre}</td>
                  <td>{e.descripcion}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => editar(e._id)}
                      className="hospital-btn hospital-btn--primary mr-2"
                      disabled={loading}
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.8125rem" }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => eliminar(e._id)}
                      className="hospital-btn hospital-btn--danger"
                      disabled={loading}
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.8125rem" }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
