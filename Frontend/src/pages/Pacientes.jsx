import { useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";

export default function Pacientes() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ cedula: "", nombres: "", telefono: "", correo: "" });
  const [edit, setEdit] = useState(null);
  const [loading, setLoading] = useState(false);
  const { fetchDataBackend } = useFetch();

  useEffect(() => {
    cargarPacientes();
  }, []);

  const cargarPacientes = async () => {
    setLoading(true);
    const result = await fetchDataBackend("/pacientes");
    if (result?.ok) {
      setItems(result.data || []);
    }
    setLoading(false);
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => {
    setForm({ cedula: "", nombres: "", telefono: "", correo: "" });
    setEdit(null);
  };

  const guardar = async (e) => {
    e.preventDefault();
    if (!form.cedula || !form.nombres || !form.correo) return;

    setLoading(true);
    let result;
    if (edit) {
      result = await fetchDataBackend(`/pacientes/${edit}`, form, "PUT");
      if (result?.ok) {
        setItems(items.map((i) => (i._id === edit ? result.data : i)));
      }
    } else {
      result = await fetchDataBackend("/pacientes", form, "POST");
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
    if (confirm("¿Está seguro que desea eliminar este paciente?")) {
      setLoading(true);
      const result = await fetchDataBackend(`/pacientes/${id}`, null, "DELETE");
      if (result?.ok) {
        setItems(items.filter((i) => i._id !== id));
      }
      setLoading(false);
    }
  };

  return (
    <section className="hospital-card">
      <h3 className="hospital-card__title">Gestión de Pacientes</h3>
      <form onSubmit={guardar} className="hospital-form hospital-form--grid-2 mb-6">
        <input
          name="cedula"
          value={form.cedula}
          onChange={onChange}
          placeholder="Cédula"
          className="hospital-input"
          required
        />
        <input
          name="nombres"
          value={form.nombres}
          onChange={onChange}
          placeholder="Nombres completos"
          className="hospital-input"
          required
        />
        <input
          name="telefono"
          value={form.telefono}
          onChange={onChange}
          placeholder="Teléfono"
          className="hospital-input"
        />
        <input
          name="correo"
          value={form.correo}
          onChange={onChange}
          type="email"
          placeholder="Correo"
          className="hospital-input"
          required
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
              <th>Cédula</th>
              <th>Nombres</th>
              <th>Teléfono</th>
              <th>Correo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && items.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-[var(--hospital-secondary)]">
                  Cargando...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-[var(--hospital-text)]">
                  No hay pacientes registrados
                </td>
              </tr>
            ) : (
              items.map((p) => (
                <tr key={p._id}>
                  <td>{p.cedula}</td>
                  <td>{p.nombres}</td>
                  <td>{p.telefono}</td>
                  <td>{p.correo}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => editar(p._id)}
                      className="hospital-btn hospital-btn--primary mr-2"
                      disabled={loading}
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.8125rem" }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => eliminar(p._id)}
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
