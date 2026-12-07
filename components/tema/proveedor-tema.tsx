"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

/** Guarda la preferencia de tema; la primera vez usa la del sistema. */
export function ProveedorTema({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
