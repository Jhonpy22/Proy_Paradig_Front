import Carts from "../hooks/carts";

const NivelFacil = () => {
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
    "Fresa",
    "Fresa",
    "Guayaba",
    "Guayaba",
    "Higo",
    "Higo",
    "Fresa",
    "Fresa",
    "Guayaba",
    "Guayaba",
    "Higo",
    "Higo",
    "Guayaba",
    "Guayaba",
    "Higo",
    "Higo",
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
      <div className="min-h-screen w-full flex flex-col items-center gap-3">
        <div className="flex flex-col bg-blue-600 backdrop-blur-md border border-black shadow-lg rounded-3xl items-center justify-center w-full h-full max-w-7xl py-1">
          {/* detalles de partida */}
          <div className="flex items-center justify-between border w-full px-10">
            <div className="flex flex-col border">
              <h1>
                🎮 Id de partida: <span className="font-bold">2</span>
              </h1>
              <h1>
                🏠 Id de sala: <span className="font-bold">3</span>
              </h1>
            </div>
            <div className="flex flex-col bg-amber-50 border items-center justify-center">
              <h1 className="text-lg font-bold text-green-700">Nivel Fácil</h1>
              <p className="text-sm text-gray-600">Bienvenido al nivel fácil</p>
            </div>
            <div className="flex flex-col border">
              <h1>
                ⚡ Dificultad:{" "}
                <span className="font-bold text-green-600">Fácil</span>
              </h1>
              <h1>
                ⏳ Duración: <span className="font-bold">30 min</span>
              </h1>
            </div>
          </div>
          {/* carts de jugadores en partida */}
          <div className="flex mt-6">
            <div className="flex justify-center items-center gap-4 flex-wrap">
              {Array.from({ length: 7 }).map((_, idx) => (
                <Carts key={idx} />
              ))}{" "}
            </div>
          </div>
        </div>
        {/* tablero de juego */}
        <div className="flex shadow-lg justify-center border items-center h-full w-200">
          <div
            className="grid grid-cols-6 gap-1 bg-white border rounded-xl p-2"
            style={{ width: "500px", height: "500px", placeItems: "center" }}
          >
            {frutasMezcladas.map((letra, idx) => (
              <div
                key={idx}
                className="
                  relative
                  w-14 h-18
                  bg-gradient-to-br from-amber-50 to-amber-100
                  dark:from-gray-800 dark:to-gray-900
                  border-2 border-gray-300 dark:border-gray-600
                  rounded-lg
                  shadow-lg
                  flex flex-col items-center justify-center
                  text-gray-900 dark:text-amber-300
                  text-xs font-black
                  hover:scale-110 hover:shadow-2xl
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

export default NivelFacil;
