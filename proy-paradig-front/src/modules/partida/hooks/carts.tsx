const Carts = () => {
  return (
    <div className="border hover:scale-105 hover:bg-gray-500 border-gray-700 h-20 w-48 rounded-2xl flex flex-col items-center justify-center bg-gray-800 shadow-md hover:shadow-xl transition-all duration-300">
      <h1 className="text-lg font-bold text-green-400">🎮 Jugador: 1</h1>
      <h2 className="text-sm text-gray-300">
        🏆 Puntaje: <span className="font-semibold text-white">0</span>
      </h2>
      <h2 className="text-sm text-gray-300">
        ⏳ Turno: <span className="font-semibold text-white">1</span>
      </h2>
    </div>
  );
};

export default Carts;
