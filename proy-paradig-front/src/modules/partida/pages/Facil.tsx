const NivelFacil = () => {
  return (
    <div className="flex flex-col gap-10 border h-full w-full">
      <div className="flex flex-col bg-amber-600 items-center border w-full h-20">
        <h1>Nivel Facil</h1>
        <p>Bienvenido al nivel facil</p>
      </div>
      <div className="flex justify-center items-center h-full w-full">
        <div className="grid grid-cols-4 gap-4 border h-140 w-140 px-10 py-10">
          {[
            "A",
            "A",
            "B",
            "B",
            "C",
            "C",
            "D",
            "D",
            "E",
            "E",
            "F",
            "F",
            "G",
            "G",
            "H",
            "H",
          ].map((letra, idx) => (
            <div
              key={idx}
              className="border h-20 w-20 bg-amber-700 flex items-center justify-center"
            >
              {letra}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NivelFacil;

/*
 <div className="grid grid-cols-4 gap-4 p-4 border h-full w-full">
        <div className="border flex items-center justify-center">A</div>
        <div className="border flex items-center justify-center">A</div>
        <div className="border flex items-center justify-center">B</div>
        <div className="border flex items-center justify-center">B</div>
        <div className="border flex items-center justify-center">C</div>
        <div className="border flex items-center justify-center">C</div>
        <div className="border flex items-center justify-center">D</div>
        <div className="border flex items-center justify-center">D</div>
        <div className="border flex items-center justify-center">E</div>
        <div className="border flex items-center justify-center">E</div>
        <div className="border flex items-center justify-center">F</div>
        <div className="border flex items-center justify-center">F</div>
        <div className="border flex items-center justify-center">G</div>
        <div className="border flex items-center justify-center">G</div>
        <div className="border flex items-center justify-center">H</div>
        <div className="border flex items-center justify-center">H</div>
      </div>*/
