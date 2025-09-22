import { Link } from "@tanstack/react-router";
import { useSignalRContext } from "../../../providers/SignalRProvider"; // ← Cambiar esta línea

const SeleccionNivel = () => {
  const { idSala, codigoSala, setDificultad } = useSignalRContext(); // ← Cambiar 'id' por 'idSala'

  console.log("ID de sala recibido en Seleccion Nivel:", idSala);
  console.log("Código de sala recibido en Seleccion Nivel:", codigoSala);

  const nivelFacil = (nivel: number) => {
    setDificultad(nivel);
    console.log("Dificultad seteada en Seleccion Nivel:", nivel);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-gray-900 min-h-screen">
      <Link
        className="mt-8 bg-green-500 hover:bg-green-600 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300"
        to="/nivel-facil"
        onClick={() => nivelFacil(0)}
      >
        Nivel Facil
      </Link>
      <Link
        className="mt-8 bg-yellow-400 hover:bg-yellow-500 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300"
        to="/nivel-medio"
        onClick={() => nivelFacil(1)}
      >
        Nivel Medio
      </Link>
      <Link
        className="mt-8 bg-red-500 hover:bg-red-600 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300"
        to="/nivel-dificil"
        onClick={() => nivelFacil(2)}
      >
        Nivel Dificil
      </Link>
    </div>
  );
};

export default SeleccionNivel;
