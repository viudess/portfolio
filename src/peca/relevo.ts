/** Relevo das quatro placas: a altura de cada bloco, em uma grade de 12 por 12. */
export const LADO = 12;

type Altura = (x: number, y: number, t: number) => number;

const MODULOS = [0.5, 1.5, 0.8, 1.1, 0.4, 1.9, 0.7, 1.3, 0.5];

/** Sorteio sempre igual para a mesma posição. */
const sorteio = (x: number, y: number) => {
  const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5;
  return v - Math.floor(v);
};

/** Tela: cabeçalho, menu lateral, cartões e rodapé. */
const interfaceWeb: Altura = (x, y) => {
  if (y < 2) return 0.5;
  if (x < 3) return y > 2 ? 0.28 : 0;
  if (x > 3 && x !== 8 && y > 2 && y < 7) return 0.85;
  return x > 3 && y > 7 ? 0.4 : 0;
};

/** Nove serviços independentes. */
const apis: Altura = (x, y) => (x % 4 < 3 && y % 4 < 3 ? MODULOS[(x >> 2) * 3 + (y >> 2)]! : 0);

/** Superfície que ondula com o tempo. */
const ia: Altura = (x, y, t) =>
  0.18 + 2.1 * (0.5 + 0.5 * Math.sin(x * 0.62 + t * 0.7) * Math.cos(y * 0.55 - t * 0.5)) ** 2;

/** Tabelas, com linhas de tamanhos diferentes. */
const dados: Altura = (x, y) => (x % 3 < 2 ? 0.3 + 0.75 * sorteio(x, y) : 0);

export const RELEVOS = [interfaceWeb, apis, ia, dados] as const;
