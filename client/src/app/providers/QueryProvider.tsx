import React from "react";
import type { ReactNode } from "react";

interface QueryProviderProps {
  children: ReactNode;
}

export const QueryProvider: React.FC<QueryProviderProps> = ({ children }) => {
  return <>{children}</>;
};
