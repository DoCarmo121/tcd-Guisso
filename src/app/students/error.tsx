"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function StudentsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}): React.JSX.Element {
  useEffect(() => {
    console.error("Falha ao carregar estudantes:", error);
  }, [error]);

  return (
    <main className="px-page mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center py-16 text-center">
      <div role="alert">
        <h1 className="text-2xl font-bold">
          Não foi possível carregar os dados
        </h1>
        <p className="text-muted mt-3 max-w-lg">
          O serviço de estudantes está indisponível. Tente novamente em
          instantes.
        </p>
      </div>
      <Button className="mt-6" onClick={retry}>
        Tentar novamente
      </Button>
    </main>
  );
}
