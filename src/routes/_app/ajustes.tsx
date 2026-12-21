import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button, PageHeader, Panel, TextField } from "@/components/sigma-ui";
import { codeMatches } from "@/lib/sigma/access";
import { useSigma } from "@/lib/sigma/store";

export const Route = createFileRoute("/_app/ajustes")({
  component: Ajustes,
});

function Ajustes() {
  const theme = useSigma((state) => state.theme);
  const mode = useSigma((state) => state.mode);
  const linked = useSigma((state) => state.linked);
  const favorites = useSigma((state) => state.favorites);
  const setTheme = useSigma((state) => state.setTheme);
  const setMode = useSigma((state) => state.setMode);
  const setLinked = useSigma((state) => state.setLinked);
  const removeFavorite = useSigma((state) => state.removeFavorite);
  const clearMessages = useSigma((state) => state.clearMessages);
  const [code, setCode] = useState("");
  const [note, setNote] = useState("");

  return (
    <div className="grid gap-5">
      <PageHeader
        title="Ajustes"
        lede="El tema oscuro es el de partida. La letra sigue siendo grande en los dos temas."
      />
      <Panel>
        <h2 className="text-2xl font-bold">Modo de chat</h2>
        <div className="mt-3 grid gap-2" role="group" aria-label="Modo por defecto">
          <Choice
            pressed={mode === "sigma"}
            onClick={() => setMode("sigma")}
            title="Sigma"
            detail="Preciso y fiel a la definición."
          />
          <Choice
            pressed={mode === "abierto"}
            onClick={() => setMode("abierto")}
            title="Abierto"
            detail="Más amplio y ligero. La misma base."
          />
        </div>
      </Panel>
      <Panel>
        <h2 className="text-2xl font-bold">Tema</h2>
        <div className="mt-3 grid gap-2" role="group" aria-label="Tema">
          <Choice pressed={theme === "dark"} onClick={() => setTheme("dark")} title="Oscuro" detail="Alto contraste, menos brillo." />
          <Choice pressed={theme === "light"} onClick={() => setTheme("light")} title="Claro" detail="Fondo de papel, texto oscuro." />
        </div>
      </Panel>
      <Panel>
        <h2 className="text-2xl font-bold">Acceso para vinculados</h2>
        <p className="mt-2 text-lg">
          {linked
            ? "Este dispositivo está vinculado. El chat con el agente está abierto."
            : "Sin código, la secuencia, los tonos y las fichas siguen abiertos. El agente conversacional pide el código del grupo."}
        </p>
        {linked ? (
          <div className="mt-3">
            <Button
              onClick={() => {
                setLinked(false);
                setNote("Listo. Este dispositivo ya no queda vinculado.");
              }}
            >
              Olvidar este dispositivo
            </Button>
          </div>
        ) : (
          <form
            className="mt-4 grid gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (codeMatches(code)) {
                setLinked(true);
                setCode("");
                setNote("Código aceptado. Ya puedes usar el chat.");
              } else {
                setNote("Ese código no coincide. Pídelo a quien te invitó.");
              }
            }}
          >
            <TextField
              name="codigo"
              label="Código de invitación"
              autoComplete="off"
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />
            <Button type="submit" variant="primary">
              Vincular
            </Button>
          </form>
        )}
        {note ? (
          <p className="mt-3 text-lg" role="status">
            {note}
          </p>
        ) : null}
      </Panel>
      <Panel>
        <h2 className="text-2xl font-bold">Favoritos</h2>
        {favorites.length === 0 ? (
          <p className="mt-2 text-lg text-muted">Todavía no hay nada guardado en este dispositivo.</p>
        ) : (
          <ul className="mt-3 grid gap-3">
            {favorites.map((favorite) => (
              <li key={favorite.id} className="border-b border-border pb-3">
                <p className="text-lg font-bold">{favorite.title}</p>
                <p className="text-muted">{favorite.detail}</p>
                <div className="mt-2">
                  <Button onClick={() => removeFavorite(favorite.id)}>Quitar</Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
      <Panel>
        <h2 className="text-2xl font-bold">Conversación</h2>
        <p className="mt-2 text-lg">El historial del chat se queda en este dispositivo.</p>
        <div className="mt-3">
          <Button onClick={clearMessages}>Borrar el chat</Button>
        </div>
      </Panel>
    </div>
  );
}

function Choice({
  pressed,
  onClick,
  title,
  detail,
}: {
  pressed: boolean;
  onClick: () => void;
  title: string;
  detail: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-12 rounded-lg border px-4 py-3 text-left ${
        pressed ? "border-primary bg-raised" : "border-border bg-bg"
      }`}
    >
      <span className="block text-lg font-bold">{title}</span>
      <span className="block text-muted">{detail}</span>
    </button>
  );
}
