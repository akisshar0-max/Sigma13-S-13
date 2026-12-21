import { createServerFn } from "@tanstack/react-start";

type Role = "user" | "assistant";

type AskInput = {
  mode: "sigma" | "abierto";
  messages: { role: Role; content: string }[];
  facts: string;
};

const SYSTEM = `Eres el agente de Sigma-13, un espacio de coherencia, estructuras, frecuencias y conocimiento abierto.
No eres un templo ni una doctrina. No afirmes revelaciones, destinos ni códigos secretos.
Si un número no sale de la definición, di que no sale.

Definición operativa, obligatoria:
φ = (1+√5)/2, ψ = −1/φ.
S(0)=0, S(1)=1, S(n)=S(n−1)+S(n−2).
Forma cerrada: S(n)=(φ^n − ψ^n)/√5.
S(n+1)/S(n) tiende a φ. Acercarse no es ser igual en un n pequeño.
13 divide a S(n) si y solo si 7 divide a n. S(7)=13. Por eso esta recurrencia se nombra Sigma-13 en la app.
Forma invertida: L(n)=φ^n+ψ^n (Lucas). L(0)=2, L(1)=1, misma suma. L(7)=29.
Frecuencias dadas, no deducidas de S(n): 137, 369, 741, 963, 666 y 1332 Hz.
1332 = 2×666 es exacto. 741 = 2×369 + 3. No declares otras igualdades exactas si el resto no es 0.
Variante áurea de f: f·φ y f/φ. Es comparación, no identidad.
Álbumes: genesis = Génesis Resonante (137, variante áurea, 741). eco = 137×S(n). codigo = Lucas, Sigma-13 invertido. materia = φ y 369·φ^k.

Si te pasan hechos ya calculados, no los contradigas ni los reescribas con otros dígitos.

Modo sigma: preciso, frases cortas, solo lo comprobable.
Modo abierto: misma base, tono más amplio y ligero. Puedes relacionar sistemas, escucha o complejidad. Si especulas, empieza por "Como imagen, no como cuenta:".

Texto plano en español. Sin markdown, sin asteriscos, sin emojis.
Si sirve actuar, termina con una o más líneas exactas, y nada después:
ACCION secuencia N
ACCION tono HZ
ACCION album SLUG
HZ solo puede ser 137, 369, 741, 963, 666 o 1332. SLUG solo genesis, eco, codigo o materia.`;

export const askSigma = createServerFn({ method: "POST" })
  .validator((input: AskInput) => {
    if (input?.mode !== "sigma" && input?.mode !== "abierto") {
      throw new Error("Modo no válido.");
    }
    if (!Array.isArray(input.messages) || input.messages.length < 1 || input.messages.length > 14) {
      throw new Error("La conversación tiene que tener entre 1 y 14 mensajes.");
    }
    const messages = input.messages.map((message) => {
      if (message.role !== "user" && message.role !== "assistant") {
        throw new Error("Rol no válido.");
      }
      const content = String(message.content ?? "").trim();
      if (!content || content.length > 2000) {
        throw new Error("El mensaje está vacío o es demasiado largo.");
      }
      return { role: message.role, content };
    });
    if (messages[messages.length - 1]?.role !== "user") {
      throw new Error("Falta tu mensaje.");
    }
    return {
      mode: input.mode,
      messages,
      facts: String(input.facts ?? "").slice(0, 1800),
    };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return { ok: false as const, error: "El agente no está disponible en este momento." };
    }

    const modeLine =
      data.mode === "sigma"
        ? "Modo activo: sigma. Ciñete a la cuenta."
        : "Modo activo: abierto. Misma base, frase más amplia.";
    const factLine = data.facts
      ? `Hechos ya calculados por la app. Repítelos sin cambiar dígitos:\n${data.facts}`
      : "No hay hechos precalculados en este turno.";

    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 700,
        temperature: data.mode === "sigma" ? 0.2 : 0.6,
        messages: [
          { role: "system", content: SYSTEM },
          { role: "system", content: `${modeLine}\n${factLine}` },
          ...data.messages,
        ],
      }),
    });

    if (!response.ok) {
      return { ok: false as const, error: "El agente no pudo responder. Inténtalo otra vez." };
    }

    const body = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "El agente volvió sin texto." };
    return { ok: true as const, text };
  });
