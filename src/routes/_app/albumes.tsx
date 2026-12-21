import { createFileRoute } from "@tanstack/react-router";
import { FavoriteButton, PageHeader, Panel, ToneButton } from "@/components/sigma-ui";
import { albums } from "@/lib/sigma/content";
import { PHI, ecoRow, formatHz, groupInt, lucas, s, unfold369 } from "@/lib/sigma/math";

export const Route = createFileRoute("/_app/albumes")({
  component: Albumes,
});

function Albumes() {
  const eco = Array.from({ length: 8 }, (_, index) => {
    const n = index + 1;
    return { n, hz: ecoRow(n) };
  });
  const viva = Array.from({ length: 5 }, (_, k) => ({ k, hz: unfold369(k) }));
  const lucasRows = Array.from({ length: 13 }, (_, n) => ({ n, value: lucas(n), s: s(n) }));

  return (
    <div className="grid gap-5">
      <PageHeader
        title="Álbumes"
        lede="Cuatro fichas. Cada una dice qué número usa y qué no está afirmando."
      />
      <article id="genesis">
        <Panel>
          <h2 className="text-2xl font-bold">{albums[0].title}</h2>
          <p className="mt-1 text-lg text-muted">{albums[0].line}</p>
          {albums[0].paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-lg">
              {paragraph}
            </p>
          ))}
          <ul className="mt-4 grid gap-2 text-lg tabular-nums">
            <li>Origen: 137 Hz</li>
            <li>Variante áurea: {formatHz(137 * PHI)} Hz y {formatHz(137 / PHI)} Hz</li>
            <li>741 Hz</li>
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <ToneButton hz={137} label="Oír 137" />
            <ToneButton hz={741} label="Oír 741" />
            <FavoriteButton kind="album" title={albums[0].title} detail={albums[0].line} />
          </div>
        </Panel>
      </article>
      <article id="eco">
        <Panel>
          <h2 className="text-2xl font-bold">{albums[1].title}</h2>
          <p className="mt-1 text-lg text-muted">{albums[1].line}</p>
          {albums[1].paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-lg">
              {paragraph}
            </p>
          ))}
          <ul className="mt-4 grid gap-2">
            {eco.map((row) => (
              <li key={row.n} className="flex flex-wrap items-center justify-between gap-2 text-lg tabular-nums">
                <span>
                  n = {row.n}: {row.hz} Hz
                </span>
                <ToneButton hz={row.hz} label="Oír" />
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <FavoriteButton kind="album" title={albums[1].title} detail={albums[1].line} />
          </div>
        </Panel>
      </article>
      <article id="codigo">
        <Panel>
          <h2 className="text-2xl font-bold">{albums[2].title}</h2>
          <p className="mt-1 text-lg text-muted">{albums[2].line}</p>
          {albums[2].paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-lg">
              {paragraph}
            </p>
          ))}
          <div className="mt-4 max-w-full overflow-x-auto">
            <table className="w-full text-left text-lg">
              <caption className="sr-only">S(n) al lado de L(n), de 0 a 12</caption>
              <thead>
                <tr className="border-b border-border">
                  <th className="py-2 pr-3">n</th>
                  <th className="py-2 pr-3">S(n)</th>
                  <th className="py-2">L(n)</th>
                </tr>
              </thead>
              <tbody>
                {lucasRows.map((row) => (
                  <tr key={row.n} className="border-b border-border tabular-nums">
                    <td className="py-2 pr-3">{row.n}</td>
                    <td className="py-2 pr-3">{groupInt(row.s)}</td>
                    <td className="py-2">{groupInt(row.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <FavoriteButton kind="album" title={albums[2].title} detail={albums[2].line} />
          </div>
        </Panel>
      </article>
      <article id="materia">
        <Panel>
          <h2 className="text-2xl font-bold">{albums[3].title}</h2>
          <p className="mt-1 text-lg text-muted">{albums[3].line}</p>
          {albums[3].paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-lg">
              {paragraph}
            </p>
          ))}
          <p className="mt-3 text-lg tabular-nums">φ = {PHI.toFixed(12)}</p>
          <ul className="mt-3 grid gap-2">
            {viva.map((row) => (
              <li key={row.k} className="flex flex-wrap items-center justify-between gap-2 text-lg tabular-nums">
                <span>
                  369 × φ^{row.k} = {formatHz(row.hz)} Hz
                </span>
                <ToneButton hz={row.hz} label="Oír" />
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <FavoriteButton kind="album" title={albums[3].title} detail={albums[3].line} />
          </div>
        </Panel>
      </article>
    </div>
  );
}
