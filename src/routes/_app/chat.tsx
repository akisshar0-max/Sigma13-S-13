import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button, FavoriteButton, PageHeader, Panel, ToneButton } from "@/components/sigma-ui";
import { askSigma } from "@/lib/sigma/agent";
import { albumBySlug } from "@/lib/sigma/content";
import { actionsFromModel, actionsFromText, factsFor, localReply, type Action } from "@/lib/sigma/intent";
import { useSigma, type ChatMode } from "@/lib/sigma/store";

export const Route = createFileRoute("/_app/chat")({
  component: Chat,
});

const prompts = ["Calcula S(7)", "Explica la forma cerrada", "Qué relación hay entre 1332 y 666", "Háblame de Eco"];

function Chat() {
  const mode = useSigma((state) => state.mode);
  const setMode = useSigma((state) => state.setMode);
  const linked = useSigma((state) => state.linked);
  const messages = useSigma((state) => state.messages);
  const pushMessage = useSigma((state) => state.pushMessage);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    if (trimmed.length > 2000) {
      setError("El mensaje pasa de 2000 caracteres.");
      return;
    }
    setError("");
    setDraft("");
    const actions = actionsFromText(trimmed);
    const facts = factsFor(actions);
    pushMessage({ id: crypto.randomUUID(), role: "user", text: trimmed });

    if (!linked) {
      pushMessage({
        id: crypto.randomUUID(),
        role: "assistant",
        text: localReply(actions, mode),
        actions,
      });
      return;
    }

    setPending(true);
    try {
      const history = [...useSigma.getState().messages].slice(-12).map((message) => ({
        role: message.role,
        content: message.text.slice(0, 1500),
      }));
      const result = await askSigma({ data: { mode, messages: history, facts } });
      if (!result.ok) {
        pushMessage({
          id: crypto.randomUUID(),
          role: "assistant",
          text: `${result.error} Mientras tanto, la cuenta local sigue en pie.\n\n${localReply(actions, mode)}`,
          actions,
        });
        return;
      }
      const parsed = actionsFromModel(result.text);
      pushMessage({
        id: crypto.randomUUID(),
        role: "assistant",
        text: parsed.prose || localReply(actions, mode),
        actions: dedupe([...actions, ...parsed.actions]),
      });
    } catch {
      pushMessage({
        id: crypto.randomUUID(),
        role: "assistant",
        text: `No se pudo hablar con el agente.\n\n${localReply(actions, mode)}`,
        actions,
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-5">
      <PageHeader
        title="Chat"
        lede="El agente explica. La app calcula, pone el tono y abre la ficha. Dos modos, una sola base."
      />
      <div className="grid gap-2" role="group" aria-label="Modo del agente">
        <ModeButton current={mode} mode="sigma" onPick={setMode} title="Modo Sigma" detail="Preciso y fiel a la formalización." />
        <ModeButton current={mode} mode="abierto" onPick={setMode} title="Modo Abierto" detail="Más amplio y ligero. No cambia los números." />
      </div>
      {!linked ? (
        <Panel>
          <p className="text-lg">
            Sin el código de vinculados, las cuentas y los tonos responden aquí mismo. La conversación libre
            espera el código.
          </p>
          <p className="mt-3">
            <Link to="/ajustes" className="text-lg font-bold text-fg underline">
              Introducir código
            </Link>
          </p>
        </Panel>
      ) : null}
      <div className="grid gap-3" aria-live="polite">
        {messages.length === 0 ? (
          <p className="text-lg text-muted">Todavía no hay mensajes en este dispositivo.</p>
        ) : (
          messages.map((message) => (
            <article
              key={message.id}
              className={`rounded-lg border border-border p-4 ${message.role === "user" ? "bg-raised" : "bg-surface"}`}
            >
              <p className="text-sm font-bold tracking-wide text-muted">
                {message.role === "user" ? "Tú" : "Agente"}
              </p>
              <p className="mt-1 text-lg whitespace-pre-wrap">{message.text}</p>
              {message.actions && message.actions.length > 0 ? (
                <ul className="mt-3 grid gap-2">
                  {message.actions.map((action) => (
                    <li key={actionKey(action)}>
                      <ActionCard action={action} />
                    </li>
                  ))}
                </ul>
              ) : null}
              {message.role === "assistant" ? (
                <div className="mt-3">
                  <FavoriteButton kind="nota" title={message.text.slice(0, 48)} detail={message.text.slice(0, 180)} />
                </div>
              ) : null}
            </article>
          ))
        )}
        {pending ? <p className="text-lg">El agente está respondiendo…</p> : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <Button key={prompt} onClick={() => void send(prompt)} disabled={pending}>
            {prompt}
          </Button>
        ))}
      </div>
      <form
        className="grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          void send(draft);
        }}
      >
        <label className="block" htmlFor="mensaje">
          <span className="mb-1 block text-lg font-bold">Mensaje</span>
          <textarea
            id="mensaje"
            value={draft}
            rows={3}
            maxLength={2000}
            className="w-full rounded-lg border border-border bg-bg px-3 py-3 text-lg text-fg"
            onChange={(event) => setDraft(event.target.value)}
          />
        </label>
        {error ? (
          <p className="text-lg text-warn" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" variant="primary" disabled={pending || !draft.trim()}>
          Enviar
        </Button>
      </form>
    </div>
  );
}

function ModeButton({
  current,
  mode,
  onPick,
  title,
  detail,
}: {
  current: ChatMode;
  mode: ChatMode;
  onPick: (mode: ChatMode) => void;
  title: string;
  detail: string;
}) {
  const pressed = current === mode;
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onPick(mode)}
      className={`min-h-12 rounded-lg border px-4 py-3 text-left ${pressed ? "border-primary bg-raised" : "border-border bg-surface"}`}
    >
      <span className="block text-lg font-bold">{title}</span>
      <span className="block text-muted">{detail}</span>
    </button>
  );
}

function ActionCard({ action }: { action: Action }) {
  if (action.type === "secuencia") {
    return (
      <p className="text-lg">
        La ficha numérica está en el texto. También puedes abrir{" "}
        <Link to="/secuencia" className="font-bold text-fg underline">
          Secuencia
        </Link>
        .
      </p>
    );
  }
  if (action.type === "tono") {
    return (
      <div className="flex flex-wrap gap-2">
        <ToneButton hz={action.hz} label={`Oír ${action.hz} Hz`} />
      </div>
    );
  }
  const album = albumBySlug(action.slug);
  if (!album) return null;
  return (
    <p className="text-lg">
      <Link to="/albumes" hash={action.slug} className="font-bold text-fg underline">
        {album.title}
      </Link>
      . {album.line}
    </p>
  );
}

function actionKey(action: Action): string {
  if (action.type === "secuencia") return `s-${action.n}`;
  if (action.type === "tono") return `t-${action.hz}`;
  return `a-${action.slug}`;
}

function dedupe(actions: Action[]): Action[] {
  const seen = new Set<string>();
  return actions.filter((action) => {
    const key = actionKey(action);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
