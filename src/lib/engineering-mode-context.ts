import { createContext, useContext } from "react";

export type EngineeringModeContextValue = {
  enabled: boolean;
  toggle: () => void;
};

export const EngineeringModeContext = createContext<EngineeringModeContextValue | null>(null);

export function useEngineeringMode() {
  const ctx = useContext(EngineeringModeContext);
  if (!ctx) {
    throw new Error("useEngineeringMode must be used within an EngineeringModeProvider");
  }
  return ctx;
}
