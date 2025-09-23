import { useState, useEffect } from 'react';

export const useCurrentPlayer = () => {
  const [currentPlayerName, setCurrentPlayerName] = useState<string>('');

  useEffect(() => {
    // Intentar obtener el nombre del jugador desde diferentes fuentes
    const sources = [
      () => sessionStorage.getItem('currentPlayerName'),
      () => localStorage.getItem('currentPlayerName'),
      () => {
        // Buscar en el historial de navegación o URL params
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('playerName');
      }
    ];

    for (const getSource of sources) {
      const name = getSource();
      if (name && name.length > 0 && !name.match(/^[A-Z0-9]{8}$/)) { // No es un código de sala
        setCurrentPlayerName(name);
        console.log("✅ Nombre del jugador encontrado:", name);
        break;
      }
    }
  }, []);

  const setPlayerName = (name: string) => {
    setCurrentPlayerName(name);
    sessionStorage.setItem('currentPlayerName', name);
    localStorage.setItem('currentPlayerName', name);
    console.log("💾 Nombre del jugador guardado:", name);
  };

  return {
    currentPlayerName,
    setPlayerName
  };
};