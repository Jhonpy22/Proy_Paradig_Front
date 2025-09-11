import { createContext, useContext } from "react";

type SignalRContextType = {
  connectionId: string | null;
};

export const SignalRContext = createContext<SignalRContextType | undefined>(
  undefined
);

export const useSignalRContext = () => {
  const context = useContext(SignalRContext);
  if (!context)
    throw new Error(
      "useSignalRContext debe usarse dentro de <SignalRProvider>"
    );
  return context;
};
