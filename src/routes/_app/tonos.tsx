import { createFileRoute } from "@tanstack/react-router";
import { FavoriteButton, PageHeader, Panel, StopToneButton, ToneButton } from "@/components/sigma-ui";
import { FREQUENCIES, PHI, formatHz, relate } from "@/lib/sigma/math";
import { useSigma } from "@/lib/sigma/store";

export const Route = createFileRoute("/_app/tonos")({
  component: Tonos,
});

function Tonos() {
  const volume = useSigma((state) => state.volume);
  const setVolume = useSigma((state) => state.setVolume);

  return (
    <div className="grid gap-5">
      <PageHeader
        title="Frecuencias y tonos"
        lede="Seis frecuencias dadas. Se oyen como tono puro o como drone. No se deducen de S(n)."
      />

      <Panel>
        <label className="block text-lg font-bold" htmlFor="volumen">
          Volumen
        </label>
        <p className="mt-1 text-muted" id="volumen-ayuda">
          Empieza bajo. {Math.round(volume * 100)} de 100.
        </p>
        <input
          id="volumen"
          className="mt-3 h-12 w-full accent-primary"
          type="range"
          min={0}
          max={100}
          value={Math.round(volume * 100)}
          aria-describedby="volumen-ayuda"
          onChange={(event) => setVolume(Number(event.target.value) / 100)}
        />
        <div className="mt-3">
          <StopToneButton />
        </div>
      </Panel>

      <ul className="grid gap-3">
        {FREQUENCIES.map((hz) => (
          <li key={hz}>
            <Panel>
              <p className="text-3xl font-bold tabular-nums">{hz} Hz</p>
              <p className="mt-1 text-lg text-muted">
                Áurea: {formatHz(hz * PHI)} Hz y {formatHz(hz / PHI)} Hz
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <ToneButton hz={hz} kind="puro" label="Tono puro" />
                <ToneButton hz={hz} kind="drone" label="Drone" />
                <FavoriteButton kind="tono" title={`${hz} Hz`} detail="Frecuencia del conjunto principal." />
              </div>
            </Panel>
          </li>
        ))}
      </ul>

      <Panel>
        <h2 className="text-2xl font-bold">Relaciones</h2>
        <p className="mt-2 text-lg">
          Solo se llama exacta una relación cuando el resto es cero. El resto se enseña.
        </p>
        <ul className="mt-4 grid gap-3 text-lg">
          {FREQUENCIES.map((hz, index) => {
            const prev = index > 0 ? FREQUENCIES[index - 1] : null;
            return (
              <li key={hz} className="border-b border-border pb-3 tabular-nums">
                <p className="font-bold">{hz} frente a 137</p>
                <p>{relate(hz, 137)}</p>
                {prev ? (
                  <>
                    <p className="mt-1 font-bold">
                      {hz} frente a {prev}
                    </p>
                    <p>{relate(hz, prev)}</p>
                  </>
                ) : (
                  <p className="mt-1">Es el origen del conjunto.</p>
                )}
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel>
        <h2 className="text-2xl font-bold">Variante áurea</h2>
        <p className="mt-2 text-lg">
          Para cada frecuencia f se calculan f × φ y f / φ. Sirven para comparar. No sustituyen al conjunto.
        </p>
        <ul className="mt-4 grid gap-2 text-lg tabular-nums">
          {FREQUENCIES.map((hz) => (
            <li key={hz}>
              {hz} → {formatHz(hz * PHI)} y {formatHz(hz / PHI)}
            </li>
          ))}
        </ul>
      </Panel>

      <p className="text-lg text-muted">Combinar dos frecuencias a la vez queda para una fase posterior.</p>
    </div>
  );
}
