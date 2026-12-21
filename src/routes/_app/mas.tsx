import { createFileRoute } from "@tanstack/react-router";
import { BigLink, PageHeader } from "@/components/sigma-ui";

export const Route = createFileRoute("/_app/mas")({
  component: Mas,
});

function Mas() {
  return (
    <div>
      <PageHeader title="Más" lede="El resto del espacio. Todo se lee igual de grande." />
      <nav aria-label="Más secciones" className="grid gap-3">
        <BigLink to="/albumes" title="Álbumes" detail="Génesis, Eco, Código Persistente y Materia Viva." />
        <BigLink to="/explora" title="Explora" detail="Sistemas, tecnología, conocimiento abierto, reflexiones." />
        <BigLink to="/compendio" title="Compendio" detail="Definición, propiedades y base verificable." />
        <BigLink to="/ajustes" title="Ajustes" detail="Modo, tema, favoritos y código de vinculados." />
      </nav>
    </div>
  );
}
