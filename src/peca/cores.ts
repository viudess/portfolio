type Rgb = [number, number, number];
/** Cor de cima, do lado direito e do lado esquerdo de um bloco. */
export type Faces = [string, string, string];

const DESTAQUE: Rgb = [255, 106, 77];
const PRETO: Rgb = [0, 0, 0];

export function lerHex(texto: string): Rgb {
  let hex = texto.trim().slice(1);
  if (hex.length === 3) hex = [...hex].map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
}

const misturar = (a: Rgb, b: Rgb, k: number) => a.map((v, i) => v + (b[i]! - v) * k) as Rgb;
const css = (c: Rgb) => `rgb(${c.map(Math.round).join(",")})`;

export const NIVEIS_APAGADO = 6;
export const NIVEIS = 9;

export interface Paleta {
  destaque: string;
  /** Por nível de apagado, altura e calor. Calcular antes evita misturar cores a cada quadro. */
  blocos: Faces[][][];
  placas: { faces: Faces; grade: string }[];
}

/** Monta a paleta com as variáveis --c1 a --c4 do tema atual. */
export function montarPaleta(elemento: Element): Paleta {
  const estilo = getComputedStyle(elemento);
  const [baixo, alto, base, fundo] = ["--c1", "--c2", "--c3", "--c4"].map((v) =>
    lerHex(estilo.getPropertyValue(v)),
  ) as [Rgb, Rgb, Rgb, Rgb];
  const niveis = (n: number) => Array.from({ length: n }, (_, i) => i / (n - 1));

  const porApagado = niveis(NIVEIS_APAGADO).map((k) => {
    const pintar = (c: Rgb) => css(misturar(c, fundo, k * 0.74));
    return {
      blocos: niveis(NIVEIS).map((altura) =>
        niveis(NIVEIS).map((calor): Faces => {
          const cor = misturar(misturar(baixo, alto, altura), DESTAQUE, calor);
          return [pintar(cor), pintar(misturar(cor, base, 0.42)), pintar(misturar(cor, base, 0.7))];
        }),
      ),
      placa: {
        faces: [pintar(base), pintar(misturar(base, PRETO, 0.3)), pintar(misturar(base, PRETO, 0.5))] as Faces,
        grade: pintar(misturar(base, alto, 0.3)),
      },
    };
  });
  return {
    destaque: css(DESTAQUE),
    blocos: porApagado.map((n) => n.blocos),
    placas: porApagado.map((n) => n.placa),
  };
}
