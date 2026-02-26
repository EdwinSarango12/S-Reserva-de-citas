import { useMemo, useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";

export default function Citas() {
  const [pacientes, setPacientes] = useState([]);
  const [especialidades, setEspecialidades] = useState([]);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    paciente: "",
    especialidad: "",
    fecha: "",
    hora: "",
    estado: "Pendiente",
    nota: "",
  });
  const [edit, setEdit] = useState(null);
  const [loading, setLoading] = useState(false);
  const { fetchDataBackend } = useFetch();

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setLoading(true);

    const pacientesResult = await fetchDataBackend("/pacientes");
    if (pacientesResult?.ok) {
      setPacientes(pacientesResult.data || []);
    }

    const especialidadesResult = await fetchDataBackend("/especialidades");
    if (especialidadesResult?.ok) {
      setEspecialidades(especialidadesResult.data || []);
    }

    const citasResult = await fetchDataBackend("/citas");
    if (citasResult?.ok) {
      setItems(citasResult.data || []);
    }

    setLoading(false);
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => {
    setForm({
      paciente: "",
      especialidad: "",
      fecha: "",
      hora: "",
      estado: "Pendiente",
      nota: "",
    });
    setEdit(null);
  };

  const disponible = useMemo(() => {
    if (!form.especialidad || !form.fecha || !form.hora) return true;
    return !items.some(
      (c) =>
        c.especialidad?._id === form.especialidad &&
        new Date(c.fecha).toISOString().split("T")[0] === form.fecha &&
        c.hora === form.hora &&
        c.estado !== "Cancelada" &&
        (!edit || c._id !== edit)
    );
  }, [items, form, edit]);

  const guardar = async (e) => {
    e.preventDefault();
    if (!form.paciente || !form.especialidad || !form.fecha || !form.hora) return;
    if (!disponible) {
      alert("Ya existe una cita para esa especialidad y hora.");
      return;
    }

    setLoading(true);
    const payload = {
      paciente: form.paciente,
      especialidad: form.especialidad,
      fecha: form.fecha,
      hora: form.hora,
      estado: form.estado,
      nota: form.nota,
    };

    let result;
    if (edit) {
      result = await fetchDataBackend(`/citas/${edit}`, payload, "PUT");
      if (result?.ok) {
        setItems(items.map((i) => (i._id === edit ? result.data : i)));
      }
    } else {
      result = await fetchDataBackend("/citas", payload, "POST");
      if (result?.ok) {
        setItems([...items, result.data]);
      }
    }
    setLoading(false);
    if (result?.ok) reset();
  };

  const editar = (id) => {
    const c = items.find((x) => x._id === id);
    if (c) {
      setForm({
        paciente: c.paciente?._id || "",
        especialidad: c.especialidad?._id || "",
        fecha: new Date(c.fecha).toISOString().split("T")[0],
        hora: c.hora,
        estado: c.estado,
        nota: c.nota,
      });
      setEdit(id);
    }
  };

  const eliminar = async (id) => {
    if (confirm("¿Está seguro que desea cancelar esta cita?")) {
      setLoading(true);
      const result = await fetchDataBackend(`/citas/${id}`, null, "DELETE");
      if (result?.ok) {
        setItems(items.map((i) => (i._id === id ? { ...i, estado: "Cancelada" } : i)));
      }
      setLoading(false);
    }
  };

  return (
    <section className="hospital-card">
      <h3 className="hospital-card__title">Gestión de Citas</h3>

      <form onSubmit={guardar} className="hospital-form hospital-form--grid-3 mb-6">
        <select
          name="paciente"
          value={form.paciente}
          onChange={onChange}
          className="hospital-input"
          required
          disabled={loading}
        >
          <option value="">Seleccione paciente</option>
          {pacientes.map((p) => (
            <option key={p._id} value={p._id}>
              {p.nombres}
            </option>
          ))}
        </select>

        <select
          name="especialidad"
          value={form.especialidad}
          onChange={onChange}
          className="hospital-input"
          required
          disabled={loading}
        >
          <option value="">Seleccione especialidad</option>
          {especialidades.map((e) => (
            <option key={e._id} value={e._id}>
              {e.nombre}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="fecha"
          value={form.fecha}
          onChange={onChange}
          className="hospital-input"
          required
          disabled={loading}
        />
        <input
          type="time"
          name="hora"
          value={form.hora}
          onChange={onChange}
          className="hospital-input"
          required
          disabled={loading}
        />

        <select
          name="estado"
          value={form.estado}
          onChange={onChange}
          className="hospital-input"
          disabled={loading}
        >
          <option>Pendiente</option>
          <option>Confirmada</option>
          <option>Atendida</option>
          <option>Cancelada</option>
        </select>

        <input
          name="nota"
          value={form.nota}
          onChange={onChange}
          placeholder="Nota (opcional)"
          className="hospital-input col-span-2"
          disabled={loading}
        />

        <div className="col-span-3 hospital-form__actions flex-wrap gap-2">
          <div className="flex gap-2">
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
          {!disponible && (
            <span className="text-sm font-medium text-[var(--hospital-danger)]">
              Conflicto de horario para esa especialidad.
            </span>
          )}
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="hospital-table">
          <thead>
            <tr>
              <th>Paciente</th>
              <th>Especialidad</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Estado</th>
              <th>Nota</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && items.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-[var(--hospital-secondary)]">
                  Cargando...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-[var(--hospital-text)]">
                  No hay citas registradas
                </td>
              </tr>
            ) : (
              items.map((c) => (
                <tr
                  key={c._id}
                  className={c.estado === "Cancelada" ? "hospital-table__row--canceled" : ""}
                >
                  <td>{c.paciente?.nombres}</td>
                  <td>{c.especialidad?.nombre}</td>
                  <td>{new Date(c.fecha).toLocaleDateString()}</td>
                  <td>{c.hora}</td>
                  <td>{c.estado}</td>
                  <td>{c.nota}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => editar(c._id)}
                      className="hospital-btn hospital-btn--primary mr-2"
                      disabled={loading || c.estado === "Cancelada"}
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.8125rem" }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => eliminar(c._id)}
                      className="hospital-btn hospital-btn--danger"
                      disabled={loading || c.estado === "Cancelada"}
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.8125rem" }}
                    >
                      Cancelar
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
