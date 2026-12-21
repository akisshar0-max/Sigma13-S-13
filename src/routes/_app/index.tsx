import { createFileRoute } from "@tanstack/react-router";
import { BigLink } from "@/components/sigma-ui";

export const Route = createFileRoute("/_app/")({
  component: Home,
});

function Home() {
  return (
    <div>
      <p className="text-lg font-bold text-primary">Sigma-13</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Un espacio para mirar la estructura.</h1>
      <p className="mt-3 max-w-prose text-lg text-muted">
        Secuencia, tonos y un agente. Lo que se afirma se puede calcular o escuchar. No es un templo ni
        una doctrina.
      </p>
      <nav aria-label="Accesos rápidos" className="mt-6 grid gap-3">
        <BigLink to="/chat" title="Chat" detail="Modo Sigma, preciso. Modo Abierto, más ligero." />
        <BigLink to="/secuencia" title="Secuencia" detail="S(n), forma cerrada, límite φ y el 13." />
        <BigLink to="/tonos" title="Frecuencias y tonos" detail="137, 369, 741, 963, 666 y 1332." />
        <BigLink to="/albumes" title="Álbumes" detail="Cuatro fichas. Cada una dice qué mapea." />
        <BigLink to="/explora" title="Explora" detail="Patrones, tecnología y conocimiento abierto." />
      </nav>
    </div>
  );
}
