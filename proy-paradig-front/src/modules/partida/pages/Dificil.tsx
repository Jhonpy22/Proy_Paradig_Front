import Carts from "../hooks/carts";

const NivelDificil = () => {
  const frutas = [
    "Manzana",
    "Manzana",
    "Zandia",
    "Zandia",
    "Cereza",
    "Cereza",
    "Durazno",
    "Durazno",
    "Mango",
    "Mango",
    "Fresa",
    "Fresa",
    "Guayaba",
    "Guayaba",
    "Higo",
    "Higo",
    "Mango",
    "Fresa",
    "Fresa",
    "Guayaba",
    "Guayaba",
    "Higo",
    "Higo",
    "Mango",
    "Fresa",
    "Fresa",
    "Guayaba",
    "Guayaba",
    "Higo",
    "Higo",
    "Mango",
    "Fresa",
    "Fresa",
    "Guayaba",
    "Guayaba",
  ];

  function shuffleArray(array: string[]) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const frutasMezcladas = shuffleArray(frutas);

  return (
    <>
      <div className="min-h-screen w-full flex flex-col items-center gap-2 bg-gray-900 text-white px-4 py-2">
        {/* Contenedor principal */}
        <div className="flex flex-col bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-xl items-center justify-center w-full h-full max-w-7xl py-3 px-6">
          {/* detalles de partida */}
          <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
            {/* Ids */}
            <div className="flex flex-col text-gray-300">
              <h1>
                🎮 Id de partida:{" "}
                <span className="font-bold text-white">2</span>
              </h1>
              <h1>
                🏠 Id de sala: <span className="font-bold text-white">3</span>
              </h1>
            </div>

            {/* Nivel */}
            <div className="hover:scale-110 flex flex-col items-center justify-center bg-gray-700 rounded-xl px-4 py-2 shadow-md">
              <h1 className="text-lg font-bold text-green-400">Nivel Fácil</h1>
              <p className="text-sm text-gray-400">Bienvenido al nivel fácil</p>
            </div>

            {/* dificultad */}
            <div className="flex flex-col text-gray-300 text-right">
              <h1>
                ⚡ Dificultad:{" "}
                <span className="font-bold text-green-400">Fácil</span>
              </h1>
              <h1>
                ⏳ Duración:{" "}
                <span className="font-bold text-white">30 min</span>
              </h1>
            </div>
          </div>

          {/* carts de jugadores en partida */}
          <div className="flex mt-8">
            <div className="flex justify-center items-center gap-4 flex-wrap">
              {Array.from({ length: 6 }).map((_, idx) => (
                <Carts key={idx} />
              ))}
            </div>
          </div>
        </div>

        {/* tablero de juego */}
        <div className="flex shadow-xl justify-center items-center h-full w-[500px] h-[500px] rounded-2xl bg-gray-800 p-4">
          <div className="grid grid-cols-6 gap-2 w-full h-full">
            {frutasMezcladas.map((letra, idx) => (
              <div
                key={idx}
                className="
          relative
          w-full aspect-square
          max-w-[90px] max-h-[90px]
          bg-gray-700
          border border-gray-600
          rounded-lg
          shadow-md
          flex items-center justify-center
          text-white
          text-sm font-bold
          hover:scale-110 hover:shadow-xl hover:bg-gray-600
          transition-transform duration-200
          cursor-pointer
        "
              >
                {letra}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default NivelDificil;
