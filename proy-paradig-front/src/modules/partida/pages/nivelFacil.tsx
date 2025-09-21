import Carts from "../hooks/carts";
import TableroFacil from "../../turnos/hooks/tableroFacil";
import {
  useCambiarTurno,
  useCreatePartida,
  useGetPartida,
} from "../hooks/usePartida";

const NivelFacil = () => {
  const { mutate: addPartida } = useCreatePartida();
  const { mutate: addTurno } = useCambiarTurno();
  const { data: partida } = useGetPartida(6);

  const onClick = () => {
    const nuevaPartida = {
      salaId: 15,
      dificultad: 0,
    };
    console.log("🎯 Creando partida:", nuevaPartida);
    addPartida(nuevaPartida);
  };

  const onClickTurno = () => {
    const turno = {
      partidaId: 8,
      nombreJugador: "joe",
      indice: 1,
    };
    console.log("🎯 Enviando turno:", turno);
    addTurno(turno);
  };

  return (
    <>
      <div className="min-h-screen w-full flex flex-col items-center gap-2 bg-gray-900 text-white px-4 py-2">
        <div className="flex flex-col bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-xl items-center justify-center w-full h-full max-w-7xl py-3 px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
            {/* Usar datos REALES */}
            <div className="flex flex-col text-gray-300">
              <h1>
                🎮 Id de partida:{" "}
                <span className="font-bold text-white">
                  {partida?.partidaId || "Cargando..."}
                </span>
              </h1>
              <h1>
                🏠 Código de sala:{" "}
                <span className="font-bold text-white">
                  {partida?.salaCodigo || "Cargando..."}
                </span>
              </h1>
            </div>

            <div className="hover:scale-110 flex flex-col items-center justify-center bg-gray-700 rounded-xl px-4 py-2 shadow-md">
              <h1 className="text-lg font-bold text-green-400">Nivel Fácil</h1>
              <p className="text-sm text-gray-400">4X2</p>
            </div>

            <div className="flex flex-col text-gray-300 text-right">
              <h1>
                📊 Estado:{" "}
                <span className="font-bold text-white">
                  {partida?.estado || "Cargando..."}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex mt-8">
            <div className="flex justify-center items-center gap-4 flex-wrap">
              {Array.from({ length: 1 }).map((_, idx) => (
                <Carts key={idx} />
              ))}
            </div>
          </div>
        </div>
        <TableroFacil />
      </div>
      <input type="number" />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={onClick}
      >
        Crear Partida
      </button>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={onClickTurno}
        disabled={!partida} // Deshabilitar hasta tener partida
      >
        Turno {partida ? `(ID: ${partida.partidaId})` : "(Sin partida)"}
      </button>
    </>
  );
};

export default NivelFacil;
