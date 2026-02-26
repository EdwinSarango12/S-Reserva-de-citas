import { MdDeleteForever, MdInfo } from "react-icons/md";
import useFetch from "../../hooks/useFetch";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router';
import { ToastContainer } from "react-toastify";


const Table = () => {
  const { fetchDataBackend } = useFetch();
  const [players, setPlayers] = useState([]);
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("auth-token"));
  const rol= storedUser.state.rol
  const token= storedUser.state.token
  console.log(rol)
  console.log(token)

  const listPlayers = async () => {
    if (!token) {
      console.error("No hay token disponible para autenticar");
      return;
    }

    const url = `${import.meta.env.VITE_BACKEND_URL}/ranking`;
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    try {
      const response = await fetchDataBackend(url, null, "GET", headers);
      setPlayers(response); 
    } catch (error) {
      console.error("Error al listar jugadores:", error);
    }
  };

  const banPlayer = async (id) => {
    const confirmBan = confirm("¿Estás seguro de que deseas banear a este jugador?");
    if (!confirmBan) return;

    if (!token) {
      console.error("No hay token disponible para autenticar");
      return;
    }

    const url = `${import.meta.env.VITE_BACKEND_URL}/jugador/banear/${id}`;
    

    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        console.error("Error del backend:", errorMessage);
        alert("No se pudo banear al jugador");
      } else {
        alert("Jugador baneado correctamente");
      }
    } catch (error) {
      console.error("Error al hacer la petición:", error);
      alert("Error en la petición");
    }
  };

  useEffect(() => {
    if (token) {
      listPlayers();
    }
  }, [token]);
  if (!token) {
    return <p>Debes iniciar sesión para ver esta tabla.</p>;
  }

  if (players.length === 0) {
    return (
      <div
        className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400"
        style={inputStyle}
        role="alert"
      >
        <span className="font-medium">No existen registros</span>
      </div>
    );
  };
const headers = ["N°", "Nombre", "Username", "Email", "Puntaje", "Estado", "Información"];
  if (rol === "Administrador") {
    headers.push("Baneo");
  }
  return (
    <>
      <ToastContainer />
      <table className="w-full mt-5 table-auto shadow-lg bg-white " style={inputStyle}>
        <thead className="bg-red-700 text-white">
          <tr>
          {headers.map((header) => (
          <th key={header} className="p-2">
            {header}
          </th>
        ))}
        </tr>
        </thead>

        <tbody>
          {players.map((player, index) => (
            <tr
              className="bg-[#1a1a1a] text-white hover:bg-pink-800 text-center hover:text-black"
              key={player._id}
            >
              <td>{index + 1}</td>
              <td>{player.nombre}</td>
              <td>{player.username}</td>
              <td>{player.email}</td>
              <td>{1000}</td>
              <td>
                <div className="flex items-center justify-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <p className="text-green-500 text-xs font-medium">{player.status}</p>
                </div>
              </td>

              <td className="py-2 text-center hover:text-black">
                <MdInfo
                  title="Más información"
                  className="h-7 w-7 text-black cursor-pointer inline-block mr-2 hover:text-white"
                  onClick={() => navigate(`/dashboard/visualizar/${player._id}`)}
                />
              </td>

              {rol === "Administrador" && (
                <td className="py-2 text-center">
                  <MdDeleteForever
                    title="Banear jugador"
                    className="h-7 w-7 text-red-900 cursor-pointer hover:text-white"
                    onClick={() => banPlayer(player._id)}
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};


const inputStyle = {
  fontFamily: 'monospace'
};


export default Table;
