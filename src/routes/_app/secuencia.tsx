import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button, FavoriteButton, PageHeader, Panel, TextField } from "@/components/sigma-ui";
import {
  PHI,
  binetRound,
  groupInt,
  lucas,
  phiText,
  ratioText,
  ruleAgrees,
  s,
  thirteenDividesS,
} from "@/lib/sigma/math";

export const Route = createFileRoute("/_app/secuencia")({
  component: Secuencia,
});

function Secuencia() {
  const [raw, setRaw] = useState("7");
  const [check, setCheck] = useState("14");
  const [any, setAny] = useState("26");
  const [error, setError] = useState("");
  const n = Number(raw);
  const ready = Number.isInteger(n) && n >= 0 && n <= 200;

  const result = useMemo(() => {
    if (!ready) return null;
    const value = s(n);
    const binet = binetRound(n);
    return {
      value,
      ratio: n === 0 ? "—" : ratioText(n, 10),
      divides: thirteenDividesS(n),
      agrees: ruleAgrees(n),
      binet,
      match: binet !== null && binet === value.toString(),
      lucas: lucas(n),
    };
  }, [n, ready]);

  const rows = useMemo(
    () =>
      Array.from({ length: 17 }, (_, index) => ({
        n: index,
        value: groupInt(s(index)),
        ratio: ratioText(index, 6),
        by13: thirteenDividesS(index),
      })),
    [],
  );

  const chart = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => {
        const step = index + 2;
        return { n: step, cociente: Number(ratioText(step, 6)) };
      }),
    [],
  );

  const checked = Number(check);
  const checkReady = Number.isInteger(checked) && checked >= 0 && checked <= 200;
  const anyNumber = Number(any);
  const anyReady = Number.isInteger(anyNumber);

  return (
    <div className="grid gap-5">
      <PageHeader
        title="Secuencia"
        lede="S(n) es la recurrencia áurea. Cada término suma los dos anteriores. El término 7 es 13."
      />

      <Panel>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!ready) setError("Escribe un entero entre 0 y 200.");
            else setError("");
          }}
        >
          <TextField
            name="n"
            label="Índice n"
            hint="Entero de 0 a 200. Prueba 7."
            inputMode="numeric"
            value={raw}
            onChange={(event) => {
              setRaw(event.target.value);
              setError("");
            }}
          />
          <Button type="submit" variant="primary">
            Calcular S(n)
          </Button>
          {error ? (
            <p className="text-lg text-warn" role="alert">
              {error}
            </p>
          ) : null}
        </form>
        {result ? (
          <div className="mt-5 grid gap-3" aria-live="polite">
            <p className="text-3xl font-bold tabular-nums">S({n}) = {groupInt(result.value)}</p>
            <p className="text-lg">
              Cociente con el siguiente: <span className="font-bold tabular-nums">{result.ratio}</span>
            </p>
            <p className="text-lg">
              φ = <span className="font-bold tabular-nums">{phiText()}</span>
            </p>
            <p className="text-lg">{result.divides ? "13 divide a este término." : "13 no divide a este término."}</p>
            <p className="text-lg">
              {result.binet
                ? result.match
                  ? `La forma cerrada, redondeada, da ${result.binet}. Coincide con el entero.`
                  : `La forma cerrada, redondeada, da ${result.binet}. No coincide: manda la recurrencia entera.`
                : "A partir de n = 71 el decimal de la forma cerrada ya no garantiza el entero. La recurrencia sí."}
            </p>
            <p className="text-lg tabular-nums">Forma invertida L({n}) = {groupInt(result.lucas)}.</p>
            <FavoriteButton
              kind="secuencia"
              title={`S(${n}) = ${groupInt(result.value)}`}
              detail={result.divides ? "13 divide a este término." : "13 no divide a este término."}
            />
          </div>
        ) : null}
      </Panel>

      <Panel>
        <h2 className="text-2xl font-bold">Forma cerrada</h2>
        <p className="mt-2 text-lg">
          S(n) = (φⁿ − ψⁿ) / √5, con φ = (1 + √5) / 2 y ψ = −1/φ. En la app, el entero sale de la suma, y
          Binet se muestra solo para comprobarlo mientras el decimal alcanza.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-2xl font-bold">Tabla, de 0 a 16</h2>
        <div className="mt-3 max-w-full overflow-x-auto">
          <table className="w-full border-collapse text-left text-lg">
            <caption className="sr-only">Valores de S(n), cociente hacia φ y divisibilidad por 13</caption>
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-3 font-bold">n</th>
                <th className="py-2 pr-3 font-bold">S(n)</th>
                <th className="py-2 pr-3 font-bold">Cociente</th>
                <th className="py-2 font-bold">¿13?</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.n} className="border-b border-border">
                  <td className="py-2 pr-3 tabular-nums">{row.n}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.value}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.ratio}</td>
                  <td className="py-2">{row.by13 ? "Sí" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel>
        <h2 className="text-2xl font-bold">Convergencia a φ</h2>
        <p className="mt-2 text-lg">
          La línea es S(n+1)/S(n). La raya de referencia es φ ≈ {PHI.toFixed(3)}. Se acercan. No se declaran
          iguales.
        </p>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chart} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="var(--color-border)" />
              <XAxis dataKey="n" stroke="var(--color-muted)" tick={{ fill: "var(--color-muted)", fontSize: 14 }} />
              <YAxis
                domain={[1, 2]}
                stroke="var(--color-muted)"
                tick={{ fill: "var(--color-muted)", fontSize: 14 }}
                width={40}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-fg)",
                }}
              />
              <Line type="monotone" dataKey="cociente" stroke="var(--color-primary)" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel>
        <h2 className="text-2xl font-bold">Verificador de múltiplos de 13</h2>
        <p className="mt-2 text-lg">
          Regla de esta secuencia: 13 divide a S(n) exactamente cuando 7 divide a n. S(7) = 13 y S(14) = 377 =
          29 × 13.
        </p>
        <form
          className="mt-4 grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <TextField
            name="check"
            label="Comprobar S(n)"
            hint="¿13 divide a ese término, y cuadra con la regla?"
            inputMode="numeric"
            value={check}
            onChange={(event) => setCheck(event.target.value)}
          />
        </form>
        {checkReady ? (
          <p className="mt-3 text-lg" aria-live="polite">
            S({checked}) = {groupInt(s(checked))}.{" "}
            {thirteenDividesS(checked) ? "13 sí divide." : "13 no divide."}{" "}
            {ruleAgrees(checked) ? "La regla se cumple." : "La regla no se cumple en este n."}
          </p>
        ) : (
          <p className="mt-3 text-lg text-warn">Usa un entero entre 0 y 200.</p>
        )}
        <form className="mt-5 grid gap-4" onSubmit={(event) => event.preventDefault()}>
          <TextField
            name="any"
            label="Un entero cualquiera"
            hint="Solo pregunta si ese número, no el término, es múltiplo de 13."
            inputMode="numeric"
            value={any}
            onChange={(event) => setAny(event.target.value)}
          />
        </form>
        {anyReady ? (
          <p className="mt-3 text-lg" aria-live="polite">
            {anyNumber % 13 === 0 ? `${anyNumber} es múltiplo de 13.` : `${anyNumber} no es múltiplo de 13.`}
          </p>
        ) : (
          <p className="mt-3 text-lg text-warn">Escribe un entero.</p>
        )}
      </Panel>
    </div>
  );
}
