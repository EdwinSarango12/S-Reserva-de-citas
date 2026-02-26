import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

function useFetch() {
    const { token } = useAuth();

    const fetchDataBackend = async (endpoint, data = null, method = "GET", headers = {}) => {
        const loadingToast = toast.loading("Procesando solicitud...");
        try {
            const url = endpoint.startsWith("http") ? endpoint : `${API_URL}${endpoint}`;
            
            const options = {
                method,
                url,
                headers: {
                    "Content-Type": "application/json",
                    ...(token && { Authorization: `Bearer ${token}` }),
                    ...headers,
                },
                ...(data && { data }),
            };

            const response = await axios(options);
            toast.dismiss(loadingToast); 
            if (response?.data?.msg) {
                toast.success(response.data.msg);
            }
            return response?.data;
        } catch (error) {
            toast.dismiss(loadingToast); 
            console.error(error);
            const errorMsg = error.response?.data?.msg || error.response?.data?.message || "Error en la solicitud";
            toast.error(errorMsg);
            return null;
        }
    };

    return { fetchDataBackend };
}

export default useFetch;
