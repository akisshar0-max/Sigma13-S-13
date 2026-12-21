import { albumBySlug, albums, type AlbumSlug } from "./content";
import {
  FREQUENCIES,
  binetRound,
  formatHz,
  groupInt,
  isFrequency,
  lucas,
  phiText,
  ratioText,
  relate,
  ruleAgrees,
  s,
  thirteenDividesS,
  PHI,
} from "./math";

export type Action =
  | { type: "secuencia"; n: number }
  | { type: "tono"; hz: number }
  | { type: "album"; slug: AlbumSlug };

const albumWords: { slug: AlbumSlug; words: string[] }[] = [
  { slug: "genesis", words: ["génesis", "genesis", "resonante"] },
  { slug: "eco", words: ["eco"] },
  { slug: "codigo", words: ["código", "codigo", "persistente", "invertido", "lucas"] },
  { slug: "materia", words: ["materia", "viva", "despliegue"] },
];

export function actionsFromText(text: string): Action[] {
  const actions: Action[] = [];
  const seen = new Set<string>();
  const push = (action: Action) => {
    const key = JSON.stringify(action);
    if (seen.has(key)) return;
    seen.add(key);
    actions.push(action);
  };

  for (const match of text.matchAll(/S\s*\(\s*(\d+)\s*\)/gi)) {
    push({ type: "secuencia", n: Number(match[1]) });
  }
  for (const match of text.matchAll(/(?:secuencia|calcula(?:r)?|término|termino)\s+(\d+)/gi)) {
    push({ type: "secuencia", n: Number(match[1]) });
  }

  for (const hz of FREQUENCIES) {
    const re = new RegExp(`(?<![\\d])${hz}(?![\\d])`);
    if (re.test(text)) push({ type: "tono", hz });
  }

  const lower = text.toLowerCase();
  for (const album of albumWords) {
    if (album.words.some((word) => lower.includes(word))) push({ type: "album", slug: album.slug });
  }

  return actions.filter((action) => action.type !== "secuencia" || (action.n >= 0 && action.n <= 200));
}

export function actionsFromModel(text: string): { prose: string; actions: Action[] } {
  const lines = text.split("\n");
  const actions: Action[] = [];
  const kept: string[] = [];
  for (const line of lines) {
    const match = line.trim().match(/^ACCION\s+(secuencia|tono|album)\s+(\S+)/i);
    if (!match) {
      kept.push(line);
      continue;
    }
    const kind = match[1].toLowerCase();
    const arg = match[2].toLowerCase();
    if (kind === "secuencia") {
      const n = Number(arg);
      if (Number.isInteger(n) && n >= 0 && n <= 200) actions.push({ type: "secuencia", n });
    } else if (kind === "tono") {
      const hz = Number(arg);
      if (isFrequency(hz)) actions.push({ type: "tono", hz });
    } else if (kind === "album") {
      const slug = arg as AlbumSlug;
      if (albumBySlug(slug)) actions.push({ type: "album", slug });
    }
  }
  return { prose: kept.join("\n").trim(), actions };
}

export function factsFor(actions: Action[]): string {
  if (!actions.length) return "";
  const lines: string[] = [];
  for (const action of actions) {
    if (action.type === "secuencia") {
      const value = s(action.n);
      const divides = thirteenDividesS(action.n);
      const binet = binetRound(action.n);
      lines.push(
        `S(${action.n}) = ${value}. Cociente S(${action.n + 1})/S(${action.n}) = ${ratioText(action.n)}. φ ≈ ${phiText()}. 13 divide a S(${action.n}): ${divides ? "sí" : "no"}. La regla (13|S(n) ⇔ 7|n) ${ruleAgrees(action.n) ? "se cumple" : "NO se cumple"}. ${binet ? `Binet redondeado: ${binet}.` : "Binet en doble precisión ya no es exacto en este n."} L(${action.n}) = ${lucas(action.n)}.`,
      );
    } else if (action.type === "tono") {
      lines.push(
        `${action.hz} Hz está en el conjunto. Variante áurea: ${formatHz(action.hz * PHI)} Hz y ${formatHz(action.hz / PHI)} Hz. ${relate(action.hz, 137)} respecto de 137.`,
      );
    } else {
      const album = albumBySlug(action.slug);
      if (album) lines.push(`Álbum ${album.title}: ${album.line}`);
    }
  }
  return lines.join("\n");
}

export function localReply(actions: Action[], mode: "sigma" | "abierto"): string {
  if (!actions.length) {
    return "Puedo calcular S(n), poner un tono del conjunto o abrir una ficha sin el agente. Para conversar, introduce el código de vinculados en Ajustes.";
  }
  const parts = actions.map((action) => {
    if (action.type === "secuencia") {
      const value = groupInt(s(action.n));
      const divides = thirteenDividesS(action.n);
      const core = `S(${action.n}) = ${value}. ${divides ? "13 lo divide." : "13 no lo divide."} ${action.n % 7 === 0 ? "7 divide a n, así que la regla lo esperaba." : "7 no divide a n, así que la regla tampoco lo esperaba."} El cociente con el término siguiente es ${ratioText(action.n, 8)}. φ está en ${phiText()}.`;
      if (mode === "abierto") {
        return `${core} Es una cuenta, no una señal. El cociente se acerca; no hace falta apurarlo.`;
      }
      return core;
    }
    if (action.type === "tono") {
      const up = formatHz(action.hz * PHI);
      const down = formatHz(action.hz / PHI);
      const core = `${action.hz} Hz. Áurea arriba ${up} Hz, abajo ${down} Hz. ${relate(action.hz, 137)} frente a 137.`;
      if (mode === "abierto") return `${core} Si lo escuchas, empieza bajo.`;
      return core;
    }
    const album = albumBySlug(action.slug);
    return album ? `${album.title}. ${album.line}` : "";
  });
  return parts.filter(Boolean).join("\n\n");
}

export function sequenceCard(n: number): { title: string; detail: string } {
  return {
    title: `S(${n}) = ${groupInt(s(n))}`,
    detail: thirteenDividesS(n) ? "13 divide a este término." : "13 no divide a este término.",
  };
}
