const TableroFacil = () => {
  const frutas = [
    "Manzana",
    "Manzana",
    "Zandia",
    "Zandia",
    "Cereza",
    "Cereza",
    "Durazno",
    "Durazno",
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
      {/* tablero de juego */}
      <div className="flex shadow-xl justify-center items-center h-full w-[500px] h-[500px] rounded-2xl bg-gray-800 p-4">
        <div className="grid grid-cols-4 gap-6 w-full h-full">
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
    </>
  );
};

export default TableroFacil;
