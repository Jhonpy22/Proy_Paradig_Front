import { createContext, useContext, useState, ReactNode } from "react";

type SignalRContextType = {
  connectionId: string | null;
  idSala: number | null;
  setIdSala: (id: number | null) => void;
  dificultad: number | null;
  setDificultad: (dificultad: number | null) => void;
  codigoSala: string | null;
  setCodigoSala: (codigo: string | null) => void;
};

export const SignalRContext = createContext<SignalRContextType | undefined>(
  undefined
);

type SignalRProviderProps = {
  children: ReactNode;
};

export const SignalRProvider = ({ children }: SignalRProviderProps) => {
  const [connectionId] = useState<string | null>(null);
  const [idSala, setIdSala] = useState<string | null>(null);

  return (
    <SignalRContext.Provider
      value={{
        connectionId,
        idSala,
        setIdSala,
      }}
    >
      {children}
    </SignalRContext.Provider>
  );
};

export const useSignalRContext = () => {
  const context = useContext(SignalRContext);
  if (!context) {
    throw new Error(
      "useSignalRContext debe usarse dentro de <SignalRProvider>"
    );
  }
  return context;
};
