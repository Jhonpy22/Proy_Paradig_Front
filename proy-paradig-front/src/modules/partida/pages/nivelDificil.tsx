import Carts from "../hooks/carts";
import TableroDificil from "../../turnos/hooks/tableroDificil";
import {
  useCambiarTurno,
  useCreatePartida,
  useGetPartida,
} from "../hooks/usePartida";
import { useGameHub } from "../../../hooks/useSignalR";
import { useEffect, useState } from "react";
import type { JugadorSalaDto } from "../../../models/Index";
import api from "../../../api/apiConfig";
import { getHubConnection } from "../../../api//signalr";
import type { PartidaDto } from "../../../models/types/partida-types/PartidaDto.types";
import { useSignalRContext } from "../../../providers/SignalRProvider";

const NivelDificil = () => {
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
        <TableroDificil />
      </div>
    </>
  );
};

export default NivelDificil;
