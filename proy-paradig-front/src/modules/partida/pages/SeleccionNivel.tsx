import { Link } from "@tanstack/react-router";
import { useSignalRContext } from "../../../contexts/SignalRContext"; // Ajusta la ruta según tu proyecto

const SeleccionNivel = () => {
  const { idSala } = useSignalRContext(); // Obtén idSala del contexto

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-gray-900 min-h-screen">
      <Link
        className="mt-8 bg-green-500 hover:bg-green-600 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300"
        to="/nivel-facil"
      >
        Nivel Facil
      </Link>
      <Link
        className="mt-8 bg-yellow-400 hover:bg-yellow-500 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300"
        to="/nivel-medio"
      >
        Nivel Medio
      </Link>
      <Link
        className="mt-8 bg-red-500 hover:bg-red-600 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300"
        to="/nivel-dificil"
      >
        Nivel Dificil
      </Link>
    </div>
  );
};

export default SeleccionNivel;
