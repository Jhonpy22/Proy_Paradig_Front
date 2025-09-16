import { Link } from "@tanstack/react-router";
import NivelFacil from "../modules/partida/pages/nivelFacil";

export default function HomePage() {
  return <NivelFacil />;

  /*
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Bienvenido al juego de memoria!
      </h1>
      <p className="text-gray-300 mb-10 text-center max-w-md">
        Crea una sala o únete a una ya existente para comenzar a jugar.
      </p>

      <div className="flex flex-col sm:flex-row gap-6">
        <Link
          to="/crear-sala"
          className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Crear Sala
        </Link>
        <Link
          to="/unirse-sala"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Unirse a Sala
        </Link>
        <NivelFacil />
      </div>
    </div>
  );*/
}
