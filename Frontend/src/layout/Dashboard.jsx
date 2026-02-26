export default function Dashboard() {
  return (
    <section className="hospital-card">
      <h3 className="hospital-card__title">Módulos del sistema</h3>
      <ul className="hospital-dashboard-list">
        <li>
          <span className="hospital-dashboard-list__icon">Pacientes</span>
          <span>CRUD y búsqueda de pacientes.</span>
        </li>
        <li>
          <span className="hospital-dashboard-list__icon">Especialidades</span>
          <span>CRUD de especialidades (nombre, descripción).</span>
        </li>
        <li>
          <span className="hospital-dashboard-list__icon">Citas</span>
          <span>Asignación Paciente ↔ Especialidad con fecha, hora y estado.</span>
        </li>
      </ul>
    </section>
  );
}
