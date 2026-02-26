import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./layout/Layout";
import Login from "./pages/Login";
import Dashboard from "./layout/Dashboard";
import Pacientes from "./pages/Pacientes";
import Especialidades from "./pages/Especialidades";
import Citas from "./pages/Citas";
import './index.css';


function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="pacientes" element={<Pacientes />} />
            <Route path="especialidades" element={<Especialidades />} />
            <Route path="citas" element={<Citas />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
