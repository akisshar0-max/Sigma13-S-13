import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { playTone, stopTone } from "@/lib/sigma/audio";
import { useSigma } from "@/lib/sigma/store";

export function PageHeader({ title, lede }: { title: string; lede: string }) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 max-w-prose text-lg text-muted">{lede}</p>
    </header>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg border border-border bg-surface p-4 ${className}`}>
      {children}
    </section>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "quiet";
};

export function Button({ variant = "quiet", className = "", type = "button", ...props }: ButtonProps) {
  const look =
    variant === "primary"
      ? "bg-primary text-primary-fg"
      : "border border-border bg-raised text-fg";
  return (
    <button
      type={type}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 text-lg font-bold disabled:opacity-50 ${look} ${className}`}
      {...props}
    />
  );
}

export function TextField({
  label,
  hint,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  const id = props.id ?? props.name ?? label;
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-1 block text-lg font-bold">{label}</span>
      {hint ? <span className="mb-2 block text-muted">{hint}</span> : null}
      <input
        id={id}
        className="min-h-12 w-full rounded-lg border border-border bg-bg px-3 text-lg text-fg"
        {...props}
      />
    </label>
  );
}

export function ToneButton({ hz, kind = "puro", label }: { hz: number; kind?: "puro" | "drone"; label?: string }) {
  const volume = useSigma((state) => state.volume);
  return (
    <Button
      onClick={() => {
        void playTone(hz, kind, volume);
      }}
    >
      {label ?? (kind === "drone" ? `Drone ${hz}` : `Oír ${hz}`)}
    </Button>
  );
}

export function StopToneButton() {
  return (
    <Button variant="primary" onClick={stopTone}>
      Detener tono
    </Button>
  );
}

export function FavoriteButton({
  kind,
  title,
  detail,
}: {
  kind: "tono" | "album" | "secuencia" | "nota";
  title: string;
  detail: string;
}) {
  const addFavorite = useSigma((state) => state.addFavorite);
  return (
    <Button
      onClick={() => {
        addFavorite({ kind, title, detail });
      }}
    >
      Guardar
    </Button>
  );
}

export function BigLink({
  to,
  title,
  detail,
}: {
  to: "/" | "/chat" | "/secuencia" | "/tonos" | "/albumes" | "/explora" | "/compendio" | "/ajustes" | "/mas";
  title: string;
  detail: string;
}) {
  return (
    <Link
      to={to}
      className="block rounded-lg border border-border bg-surface p-4 no-underline"
    >
      <span className="block text-xl font-bold text-fg">{title}</span>
      <span className="mt-1 block text-muted">{detail}</span>
    </Link>
  );
}
