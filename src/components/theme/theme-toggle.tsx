"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";

export function ThemeToggle(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "light" ? "escuro" : "claro";

  return (
    <Button
      aria-label={`Ativar tema ${nextTheme}`}
      onClick={toggleTheme}
      size="sm"
      variant="secondary"
    >
      {theme === "light" ? "Tema escuro" : "Tema claro"}
    </Button>
  );
}
