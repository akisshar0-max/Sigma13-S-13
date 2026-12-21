import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { AudioLines, House, Menu, MessageCircle, Sigma } from "lucide-react";
import { formatHz } from "@/lib/sigma/math";
import { stopTone, usePlaying } from "@/lib/sigma/audio";
import { useSigma } from "@/lib/sigma/store";

const links = [
  { to: "/", label: "Inicio", short: "Inicio", icon: House },
  { to: "/chat", label: "Chat", short: "Chat", icon: MessageCircle },
  { to: "/secuencia", label: "Secuencia", short: "S(n)", icon: Sigma },
  { to: "/tonos", label: "Frecuencias y tonos", short: "Tonos", icon: AudioLines },
  { to: "/mas", label: "Más", short: "Más", icon: Menu },
] as const;

function NavLink({
  to,
  label,
  icon: Icon,
  compact,
}: {
  to: (typeof links)[number]["to"];
  label: string;
  icon: (typeof links)[number]["icon"];
  compact?: boolean;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const more = pathname === "/mas" || pathname === "/albumes" || pathname === "/explora" || pathname === "/compendio" || pathname === "/ajustes";
  const active =
    to === "/"
      ? pathname === "/"
      : to === "/mas"
        ? more
        : pathname === to || pathname.startsWith(`${to}/`);
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-12 items-center gap-3 rounded-lg px-3 no-underline ${
        compact ? "flex-1 flex-col justify-center gap-1 px-1 text-center" : ""
      } ${active ? "bg-raised font-bold text-fg" : "text-muted"}`}
    >
      <Icon aria-hidden="true" className="size-6 shrink-0" strokeWidth={2} />
      <span className={compact ? "text-sm leading-none" : "text-lg"}>{label}</span>
    </Link>
  );
}

export function Shell() {
  const theme = useSigma((state) => state.theme);
  const playing = usePlaying();

  useEffect(() => {
    void useSigma.persist.rehydrate();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute("content", theme === "light" ? "#f7f4ec" : "#0e1114");
  }, [theme]);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 flex-col border-r border-border bg-surface p-4 md:flex">
        <p className="px-3 text-2xl font-bold">Sigma-13</p>
        <p className="mb-6 px-3 text-muted">Coherencia comprobable.</p>
        <nav aria-label="Secciones" className="flex flex-col gap-2">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} label={link.label} icon={link.icon} />
          ))}
        </nav>
      </aside>
      <div className="md:pl-72">
        <main
          id="contenido"
          className={`mx-auto w-full max-w-3xl px-4 pt-5 ${playing ? "pb-40 md:pb-28" : "pb-nav md:pb-16"}`}
        >
          <Outlet />
        </main>
      </div>
      {playing ? (
        <div className="fixed inset-x-0 bottom-24 z-30 border-t border-border bg-surface px-4 py-3 md:bottom-0 md:left-72">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <p className="text-lg font-bold tabular-nums">
              Sonando {formatHz(playing.hz)} Hz
              <span className="mt-0 block font-normal text-muted">
                {playing.kind === "drone" ? "Drone" : "Tono puro"}
              </span>
            </p>
            <button
              type="button"
              className="inline-flex min-h-12 items-center rounded-lg bg-primary px-4 text-lg font-bold text-primary-fg"
              onClick={stopTone}
            >
              Detener
            </button>
          </div>
        </div>
      ) : null}
      <nav
        aria-label="Secciones"
        className="safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-border bg-surface md:hidden"
      >
        <div className="flex">
          {links.map((link) => (
            <NavLink key={link.to} compact to={link.to} label={link.short} icon={link.icon} />
          ))}
        </div>
      </nav>
    </div>
  );
}
