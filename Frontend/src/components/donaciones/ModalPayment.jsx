import { useState, useEffect} from "react";
import storeDonations from "../../context/storeDonations";
import { useStripe, CardElement, useElements } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';

function ModalPayment({ descripcion }) {
    const { toggleModal, payDonation } = storeDonations();
    const stripe = useStripe();
    const elements = useElements();

    const [monto, setMonto] = useState('');
    const [loading, setLoading] = useState(false);

    
    const handlePayment = async (e) => {
        e.preventDefault();

        const parsedMonto = parseFloat(monto);
        if (isNaN(parsedMonto) || parsedMonto <= 0) {
            alert("Por favor, ingresa un monto válido.");
            return;
        }

        if (!stripe || !elements) {
            console.error("Stripe.js o Elements no están disponibles.");
            return;
        }

        setLoading(true);

        const cardElement = elements.getElement(CardElement);
        const { paymentMethod, error } = await stripe.createPaymentMethod({
            type: "card",
            card: cardElement,
        });

        if (error) {
            console.error(error);
            setLoading(false);
            return;
        }

        const data = {
            paymentMethodId: paymentMethod.id,
            cantidad: Math.round(parsedMonto * 100), 
            motivo: descripcion || "Donación",
        };

        try {
            await payDonation(data);
            toggleModal(); 
        } catch (error) {
            console.error("Error al procesar donación:", error);
            toast.error("Error al procesar la donación.");
        }

    };

     useEffect(() => {
                    const link = document.createElement("link");
                    link.href = "https://fonts.googleapis.com/css2?family=Bungee&family=Lato:wght@400;900&family=Roboto:wght@400;700;900&family=Metal+Mania&display=swap";
                    link.rel = "stylesheet";
                    document.head.appendChild(link);
                    return () => {
                    document.head.removeChild(link);
                };
                }, []);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60">
            <div className="bg-[#1a1a1a]  shadow-lg overflow-y-auto p-6 max-w-lg w-full border border-[#1a1a1a] relative">
                <p className="text-white font-bold text-xl mb-4"style={ {fontFamily: 'Metal Mania, cursive', fontSize:30}}>Realizar Donación</p>

                <form onSubmit={handlePayment} className="space-y-6 p-6 rounded-lg shadow-md"style={inputStyle}>
                    <div>
                        <label className="block text-sm font-semibold text-gray-200 text-left">Descripción</label>
                        <p className="text-white bg-[#434343] p-2  text-left">
                            {descripcion}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-200 text-left">Monto</label>
                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={monto}
                            onChange={(e) => setMonto(e.target.value)}
                            placeholder="Ingresa el monto"
                            className="w-full p-2  bg-[#434343] text-white  border-[#434343] dashboard-scroll"
                        />
                    </div>

                    <label className="block text-sm font-semibold text-gray-200 text-left m-0">Tarjeta de crédito</label>
                    <div className="p-3 border border-[#434343]  bg-[#434343]">
                        <CardElement options={{ style: { base: { fontSize: '16px', color: 'white' } } }} />
                    </div>
                    <div className="flex justify-center gap-4 mt-6">
                        <button
                            type="submit"
                            className="px-6 py-2  bg-black hover:bg-[#434343] text-white transition duration-300"
                            
                            disabled={loading}
                        >
                            {loading ? "Procesando..." : "Pagar"}
                        </button>

                        <button
                            type="button"
                            className="px-6 py-2  bg-red-800 hover:bg-pink-900 text-white transition duration-300"
                            onClick={() => toggleModal()}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
const inputStyle = {
  fontFamily: 'monospace'
};
export default ModalPayment;
