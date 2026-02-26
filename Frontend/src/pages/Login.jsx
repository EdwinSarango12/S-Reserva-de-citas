import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import LiquidChrome from "../components/LiquidChrome/LiquidChrome";

export default function Login() {
    const [email, setEmail] = useState("");
    const [clave, setClave] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const ok = await login(email, clave);

        if (ok) {
            navigate("/", { replace: true });
        } else {
            setError("Usuario o contraseña incorrectos.");
        }

        setLoading(false);
    };

    return (
        <div className="login-page">
            <div className="login-page__bg">
                <LiquidChrome
                    baseColor={[0.1, 0.1, 0.1]}
                    speed={1}
                    amplitude={0.6}
                    interactive={true}
                />
            </div>
            <div className="login-page__overlay" />
            <div className="login-page__content">
                <form
                    onSubmit={handleSubmit}
                    className="login-card"
                >
                    <div className="login-card__icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10">
                            <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <h2 className="login-card__title">Sistema de Citas Médicas</h2>
                    <p className="login-card__subtitle">Inicie sesión para acceder al portal</p>
                    {error && (
                        <div className="login-card__error">
                            {error}
                        </div>
                    )}
                    <div className="login-card__field">
                        <label className="login-card__label">Correo electrónico</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="login-card__input"
                            placeholder="ejemplo@dominio.com"
                            disabled={loading}
                        />
                    </div>
                    <div className="login-card__field">
                        <label className="login-card__label">Contraseña</label>
                        <input
                            type="password"
                            value={clave}
                            onChange={(e) => setClave(e.target.value)}
                            required
                            className="login-card__input"
                            placeholder="••••••••"
                            disabled={loading}
                        />
                    </div>
                    <button
                        type="submit"
                        className="login-card__submit"
                        disabled={loading}
                    >
                        {loading ? "Ingresando..." : "Ingresar"}
                    </button>
                    <p className="login-card__hint">
                        Usuario de prueba: admin@gmail.com / 123456
                    </p>
                </form>
            </div>
        </div>
    );
}
