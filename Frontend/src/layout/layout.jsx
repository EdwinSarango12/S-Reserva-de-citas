import { Link, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/pacientes", label: "Pacientes" },
  { to: "/especialidades", label: "Especialidades" },
  { to: "/citas", label: "Citas" },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="hospital-layout">
      <aside className="hospital-sidebar">
        <div className="hospital-sidebar__brand">
          <span className="hospital-sidebar__icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
              <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003z" clipRule="evenodd" />
            </svg>
          </span>
          <h2 className="hospital-sidebar__title">Citas Médicas</h2>
        </div>
        <nav className="hospital-sidebar__nav">
          <ul className="hospital-sidebar__list">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`hospital-sidebar__link ${location.pathname === to ? "hospital-sidebar__link--active" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hospital-sidebar__footer">
          <div className="hospital-sidebar__user">
            <span className="hospital-sidebar__user-name">{user?.name}</span>
            <span className="hospital-sidebar__user-email">{user?.email}</span>
          </div>
          <button type="button" onClick={logout} className="hospital-sidebar__logout">
            Cerrar sesión
          </button>
        </div>
      </aside>

      <main className="hospital-main">
        <div className="hospital-main__welcome">
          <h1 className="hospital-main__title">Bienvenido, {user?.name}</h1>
          <p className="hospital-main__subtitle">{user?.email}</p>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
