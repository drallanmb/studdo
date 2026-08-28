/** Tons de superficie do sistema. Texto sobre amarelo, azul ou lavanda e
 * tinta; sobre tinta e branco - a escolha do tom ja define o contraste. */
export type Tone =
  | "white"
  | "cream"
  | "solar"
  | "soft"
  | "sky"
  | "coral"
  | "lavender"
  | "ink";

/** Niveis de elevacao. Oito tamanhos de sombra existiam no codigo original;
 * o sistema reconhece tres. */
export type Elevation = "sm" | "md" | "lg";

export const toneClass = (tone: Tone): string => "sd-tone-" + tone;

export const cx = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(" ");
