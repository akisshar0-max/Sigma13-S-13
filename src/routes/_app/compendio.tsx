import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/sigma-ui";
import { albums } from "@/lib/sigma/content";
import { groupInt, lucas, phiText, ruleAgrees, s } from "@/lib/sigma/math";

export const Route = createFileRoute("/_app/compendio")({
  component: Compendio,
});

function Compendio() {
  const checks = Array.from({ length: 28 }, (_, index) => ruleAgrees(index + 1));
  const passed = checks.filter(Boolean).length;

  return (
    <div className="grid gap-5">
      <PageHeader
        title="Compendio"
        lede="La definición que usa esta app. Está escrita para comprobarla, no para creerla."
      />
      <Panel>
        <h2 className="text-2xl font-bold">Definición</h2>
        <p className="mt-3 text-lg">
          Sigma-13, aquí, nombra a la recurrencia áurea porque su primer primo es 13: S(7) = 13.
        </p>
        <p className="mt-3 text-lg">S(0) = 0. S(1) = 1. S(n) = S(n−1) + S(n−2).</p>
        <p className="mt-3 text-lg">
          Forma cerrada: S(n) = (φⁿ − ψⁿ) / √5. φ = (1 + √5) / 2 ≈ {phiText()}. ψ = −1/φ.
        </p>
        <p className="mt-3 text-lg">El cociente S(n+1) / S(n) converge a φ. Convergir no es coincidir en un paso corto.</p>
      </Panel>
      <Panel>
        <h2 className="text-2xl font-bold">Propiedades</h2>
        <ul className="mt-3 grid list-disc gap-2 pl-5 text-lg">
          <li>S(7) = {groupInt(s(7))}.</li>
          <li>S(14) = {groupInt(s(14))}, y 377 = 29 × 13.</li>
          <li>13 divide a S(n) si y solo si 7 divide a n.</li>
          <li>
            Comprobación automática del 1 al 28: {passed} de {checks.length} cumplen la regla.
          </li>
          <li>L(n) = φⁿ + ψⁿ. L(7) = {groupInt(lucas(7))}. Es la forma invertida.</li>
          <li>Las frecuencias 137, 369, 741, 963, 666 y 1332 no se deducen de S(n). Están dadas.</li>
          <li>1332 = 2 × 666. 741 = 2 × 369 + 3. El resto se ve en Tonos.</li>
        </ul>
      </Panel>
      <Panel>
        <h2 className="text-2xl font-bold">Base verificable</h2>
        <p className="mt-3 text-lg">
          El entero de S(n) sale de sumar, no de pedirselo al agente. La forma cerrada se compara mientras el
          decimal alcanza, hasta n = 70. Si en algún n la regla del 13 fallara, la pantalla de Secuencia lo
          diría en vez de ocultarlo.
        </p>
        <p className="mt-3">
          <Link to="/secuencia" className="text-lg font-bold text-fg underline">
            Ir a la secuencia
          </Link>
        </p>
      </Panel>
      <Panel>
        <h2 className="text-2xl font-bold">Fichas</h2>
        <ul className="mt-3 grid gap-3">
          {albums.map((album) => (
            <li key={album.slug} className="border-b border-border pb-3">
              <p className="text-xl font-bold">{album.title}</p>
              <p className="text-lg text-muted">{album.line}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          <Link to="/albumes" className="text-lg font-bold text-fg underline">
            Abrir los álbumes
          </Link>
        </p>
      </Panel>
    </div>
  );
}
