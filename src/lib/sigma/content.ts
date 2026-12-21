export type AlbumSlug = "genesis" | "eco" | "codigo" | "materia";

export type Album = {
  slug: AlbumSlug;
  title: string;
  line: string;
  paragraphs: string[];
};

export const albums: Album[] = [
  {
    slug: "genesis",
    title: "Génesis Resonante",
    line: "Origen, variante áurea y 741.",
    paragraphs: [
      "El origen acústico de este espacio es 137 Hz. No se presenta como símbolo: es la primera frecuencia del conjunto, y se puede oír.",
      "La variante áurea no afirma que otra frecuencia “sea” φ. Multiplica y divide 137 por φ y deja el resultado al lado, para comparar.",
      "741 Hz entra como tercer punto del álbum, tal como está en el conjunto. La ficha no fuerza una igualdad que el resto no confirme.",
    ],
  },
  {
    slug: "eco",
    title: "Eco",
    line: "Fibonacci escalado desde 137.",
    paragraphs: [
      "Eco toma la secuencia S(n) y la escala por 137: el tono n es 137 × S(n) hercios.",
      "S(1) y S(2) valen 1, así que los dos primeros ecos repiten 137. A partir de ahí la escala crece como la recurrencia.",
      "Estos tonos son del álbum. No sustituyen al conjunto principal.",
    ],
  },
  {
    slug: "codigo",
    title: "Código Persistente",
    line: "Sigma-13 invertido.",
    paragraphs: [
      "Invertir, aquí, no es leer el número al revés. Es cambiar el signo de la forma cerrada: de φⁿ − ψⁿ a φⁿ + ψⁿ.",
      "Esa suma da enteros. Es la compañera de Lucas, L(n). L(7) = 29, al lado de S(7) = 13.",
      "Varios L(n) pequeños caen por debajo de lo que el oído registra como tono. El código persistente se lee; no se finge que suene.",
    ],
  },
  {
    slug: "materia",
    title: "Materia Viva",
    line: "φ y el despliegue de 369.",
    paragraphs: [
      "Materia Viva trata la estructura como proceso: un número que se mueve, no un emblema quieto.",
      "El movimiento que usa es concreto. Parte de 369 Hz y lo multiplica por φ, una vez y otra. Cada paso se puede calcular y, si cae en un rango cómodo, escuchar.",
      "φ sigue siendo el límite de S(n+1)/S(n). El despliegue no le añade otro significado.",
    ],
  },
];

export function albumBySlug(slug: string): Album | undefined {
  return albums.find((album) => album.slug === slug);
}

export const exploreSections = [
  {
    id: "sistemas",
    title: "Sistemas y patrones",
    paragraphs: [
      "Una recurrencia es una regla corta que fabrica una lista larga. S(n) solo necesita dos inicios y una suma. El patrón no está escondido: está escrito.",
      "φ aparece porque los cocientes de esa lista se acercan a un límite. Acercarse no es lo mismo que ser iguales en el paso 5 o en el 6. La tabla enseña la distancia.",
      "Cuando un resto no es cero, la relación no es exacta. Marcarlo es parte del sistema, no una falla.",
    ],
  },
  {
    id: "tecnologia",
    title: "Tecnología y complejidad",
    paragraphs: [
      "Un tono puro es un número en hercios pasado a un oscilador. 137 Hz es grave. 1332 Hz es más agudo. No hay capa oculta entre el número y el sonido.",
      "El agente conversa. Calcular S(n), comprobar el 13 y reproducir un tono no dependen de que el modelo “recuerde”: la app los hace con la misma definición de siempre.",
      "Si el agente habla de más, el modo Sigma está para cortarlo. El modo Abierto puede ensanchar la frase, no la cuenta.",
    ],
  },
  {
    id: "abierto",
    title: "Conocimiento abierto",
    paragraphs: [
      "La definición cabe en una pantalla y se puede rehacer a mano. Eso es lo abierto: no un permiso, una comprobación.",
      "El conjunto de frecuencias está dado. No sale de S(n). Mezclar las dos series sin decirlo produciría una coherencia falsa. Aquí van separadas.",
      "El código de vinculados abre la conversación con el agente. La secuencia, los tonos, los álbumes y este compendio se leen sin él.",
    ],
  },
  {
    id: "reflexiones",
    title: "Reflexiones",
    paragraphs: [
      "Coherencia, en este espacio, significa que una frase y una cuenta no se pisen. Si la frase no se puede contar, se dice.",
      "Se puede preferir el detalle o el tono más suelto. Los dos modos miran la misma base. Ninguno pide creencia.",
      "Escuchar un drone unos segundos alcanza para notar el número. No hace falta alargarlo ni subirlo.",
    ],
  },
] as const;
