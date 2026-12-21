const INVITE = "VINCULO13";

export function codeMatches(input: string): boolean {
  const norm = input
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase();
  return norm === INVITE;
}
