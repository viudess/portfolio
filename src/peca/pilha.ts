import { montarPaleta, NIVEIS, NIVEIS_APAGADO, type Faces, type Paleta } from "./cores.ts";
import { LADO, RELEVOS } from "./relevo.ts";

export interface OpcoesPilha {
  /** Distância entre as placas. */
  vao: number;
  /** Quanto as outras placas se afastam da que está em foco. */
  abertura?: number;
  /** Elementos que acompanham as placas, um para cada. */
  rotulos?: HTMLElement[];
  parado: boolean;
}

export interface Pilha {
  /** Placa em foco, ou -1 para nenhuma. */
  focar(camada: number): void;
  /** Inclinação, em radianos. */
  girar(angulo: number): void;
  atualizarCores(): void;
  destruir(): void;
}

interface Onda {
  camada: number;
  x: number;
  y: number;
  inicio: number;
}

const CAMADAS = [0, 1, 2, 3] as const;
/** Percurso da requisição: desce da interface até os dados e volta. */
const CAMINHO = [0, 1, 2, 3, 2, 1] as const;
/** Casas da grade por onde a requisição passa, uma por volta. */
const PONTOS = [
  [6, 9],
  [9, 5],
  [5, 10],
  [10, 8],
] as const;
const INCLINACAO = 0.56;
const SENO = Math.sin(INCLINACAO);
const COSSENO = Math.cos(INCLINACAO);
const MEIO = LADO / 2;
const FACES_REQUISICAO = ["#c9452b", "#a5331d"] as const;

/** Desenha quatro placas com blocos em projeção isométrica, sem biblioteca 3D. */
export function criarPilha(canvas: HTMLCanvasElement, opcoes: OpcoesPilha): Pilha {
  const { vao, abertura = 0, rotulos, parado } = opcoes;
  const g = canvas.getContext("2d");
  if (!g) return { focar() {}, girar() {}, atualizarCores() {}, destruir() {} };

  let paleta: Paleta = montarPaleta(canvas);
  let largura = 0;
  let altura = 0;
  let visivel = false;
  let quadro = 0;
  let ultimo = 0;
  let tempo = parado ? 2 : 0;
  let foco = -1;
  let angulo = 0;
  let anguloAlvo = 0;
  let passo = 0;
  let andamento = 0;
  let volta = 0;
  let ondas: Onda[] = [];
  const apagado = [0, 0, 0, 0];

  const alturaAlvo = (i: number) => {
    const natural = (1.5 - i) * vao;
    if (foco < 0 || i === foco) return natural;
    return natural + (i < foco ? abertura : -abertura);
  };
  const apagadoAlvo = (i: number) => (foco >= 0 && foco !== i ? 1 : 0);
  // Com movimento, as placas começam juntas e se abrem.
  const z: number[] = CAMADAS.map((i) => (parado ? alturaAlvo(i) : (1.5 - i) * 1.5));

  function face(cor: string, pontos: readonly number[]) {
    g!.fillStyle = cor;
    g!.beginPath();
    g!.moveTo(pontos[0]!, pontos[1]!);
    for (let i = 2; i < pontos.length; i += 2) g!.lineTo(pontos[i]!, pontos[i + 1]!);
    g!.fill();
  }

  function pintar() {
    if (!g || !largura) return;
    const espacoRotulo = rotulos ? (largura < 480 ? 128 : 176) : 0;
    const diagonal = LADO * Math.SQRT2;
    const alturaTotal = 3 * vao + 2 * abertura;
    const escala = Math.min(
      (largura - espacoRotulo - 8) / diagonal,
      (altura - 16) / (diagonal * SENO + alturaTotal * COSSENO + 2.2),
    );
    const giro = 0.785 + angulo + (parado ? 0 : 0.07 * Math.sin(tempo * 0.22));
    const c = Math.cos(giro);
    const s = Math.sin(giro);
    const centroX = (largura - espacoRotulo) / 2;
    const centroY = altura / 2 + escala * 0.8;
    const px = (x: number, y: number) => centroX + escala * (x * c - y * s);
    const py = (x: number, y: number, h: number) => centroY + escala * ((x * s + y * c) * SENO - h * COSSENO);

    const caixa = (cores: Faces, x0: number, y0: number, x1: number, y1: number, h0: number, h1: number) => {
      const dirX = px(x1, y0), frenteX = px(x1, y1), esqX = px(x0, y1);
      const dirY = py(x1, y0, 0), frenteY = py(x1, y1, 0), esqY = py(x0, y1, 0);
      const k0 = escala * COSSENO * h0, k1 = escala * COSSENO * h1;
      face(cores[1], [dirX, dirY - k1, frenteX, frenteY - k1, frenteX, frenteY - k0, dirX, dirY - k0]);
      face(cores[2], [esqX, esqY - k1, frenteX, frenteY - k1, frenteX, frenteY - k0, esqX, esqY - k0]);
      face(cores[0], [px(x0, y0), py(x0, y0, 0) - k1, dirX, dirY - k1, frenteX, frenteY - k1, esqX, esqY - k1]);
    };

    const [pontoX, pontoY] = PONTOS[volta % PONTOS.length]!;
    const de = CAMINHO[passo]!;
    const para = CAMINHO[(passo + 1) % CAMINHO.length]!;

    /** O bloco laranja que viaja entre duas placas. */
    const requisicao = (i: number) => {
      const x = pontoX + 0.5 - MEIO, y = pontoY + 0.5 - MEIO;
      const cima = z[Math.min(de, para)]! - 0.45;
      const baixo = z[i]! + RELEVOS[i]!(pontoX, pontoY, tempo);
      const saida = de < para ? cima : baixo;
      const chegada = de < para ? baixo : cima;
      const suave = andamento < 0.5 ? 2 * andamento ** 2 : 1 - 2 * (1 - andamento) ** 2;
      const h = saida + (chegada - saida) * suave;
      g.strokeStyle = paleta.destaque;
      g.lineWidth = Math.max(2, escala * 0.13);
      g.beginPath();
      g.moveTo(px(x, y), py(x, y, saida));
      g.lineTo(px(x, y), py(x, y, h));
      g.stroke();
      caixa([paleta.destaque, ...FACES_REQUISICAO], x - 0.42, y - 0.42, x + 0.42, y + 0.42, h - 0.4, h + 0.4);
    };

    g.clearRect(0, 0, largura, altura);
    // De baixo para cima, e do fundo para a frente: o que vem depois cobre o que veio antes.
    for (const i of [3, 2, 1, 0] as const) {
      const nivel = Math.round(apagado[i]! * (NIVEIS_APAGADO - 1));
      const placa = paleta.placas[nivel]!;
      const zi = z[i]!;
      const borda = MEIO + 0.3;
      caixa(placa.faces, -borda, -borda, borda, borda, zi - 0.45, zi);

      g.strokeStyle = placa.grade;
      g.lineWidth = 0.6;
      g.beginPath();
      for (let k = -MEIO; k <= MEIO; k += 2) {
        g.moveTo(px(k, -MEIO), py(k, -MEIO, zi));
        g.lineTo(px(k, MEIO), py(k, MEIO, zi));
        g.moveTo(px(-MEIO, k), py(-MEIO, k, zi));
        g.lineTo(px(MEIO, k), py(MEIO, k, zi));
      }
      g.stroke();

      const ondasDaqui = ondas.filter((o) => o.camada === i);
      for (let x = 0; x < LADO; x++) {
        for (let y = 0; y < LADO; y++) {
          const relevo = RELEVOS[i]!(x, y, tempo);
          if (relevo < 0.05) continue;
          let calor = 0;
          for (const onda of ondasDaqui) {
            const idade = tempo - onda.inicio;
            const distancia = Math.hypot(x - onda.x, y - onda.y) - idade * 7;
            calor += Math.exp((-distancia * distancia) / 1.6 - idade * 0.9);
          }
          calor = Math.min(1, calor);
          const h = relevo + calor * 0.5;
          const cores = paleta.blocos[nivel]![Math.min(NIVEIS - 1, Math.floor(h * 4.2))]![Math.floor(calor * 8.4)]!;
          const bx = x - MEIO, by = y - MEIO;
          caixa(cores, bx + 0.07, by + 0.07, bx + 0.93, by + 0.93, zi, zi + h);
        }
      }

      if (!parado && Math.max(de, para) === i) requisicao(i);

      const rotulo = rotulos?.[i];
      if (rotulo) {
        const y = py(borda, -borda, zi - 0.2);
        const x = largura - espacoRotulo + 20;
        g.strokeStyle = foco === i ? paleta.destaque : placa.grade;
        g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(px(borda, -borda), y);
        g.lineTo(x - 8, y);
        g.stroke();
        rotulo.style.transform = `translate(${x}px,${(y - 31).toFixed(1)}px)`;
      }
    }
  }

  function avancarRequisicao(dt: number) {
    andamento += dt / 0.95;
    if (andamento < 1) return;
    andamento = 0;
    passo = (passo + 1) % CAMINHO.length;
    const camada = CAMINHO[passo]!;
    const [x, y] = PONTOS[volta % PONTOS.length]!;
    ondas = [...ondas.slice(-4), { camada, x, y, inicio: tempo }];
    rotulos?.forEach((r, i) => r.classList.toggle("on", i === camada));
    if (passo === 0) volta++;
  }

  function animar(agora: number) {
    quadro = 0;
    if (!visivel) return;
    // Limita o salto depois de a aba ficar parada.
    const dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    tempo += dt;
    angulo += (anguloAlvo - angulo) * Math.min(1, dt * 4);
    for (const i of CAMADAS) {
      z[i]! += (alturaAlvo(i) - z[i]!) * Math.min(1, dt * 3.4);
      apagado[i]! += (apagadoAlvo(i) - apagado[i]!) * Math.min(1, dt * 7);
    }
    avancarRequisicao(dt);
    pintar();
    quadro = requestAnimationFrame(animar);
  }

  const tamanho = new ResizeObserver(() => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const densidade = Math.min(devicePixelRatio || 1, 2);
    largura = r.width;
    altura = r.height;
    canvas.width = largura * densidade;
    canvas.height = altura * densidade;
    g.setTransform(densidade, 0, 0, densidade, 0, 0);
    pintar();
  });
  tamanho.observe(canvas);

  // Fora da tela, a animação para e não gasta bateria.
  const presenca = new IntersectionObserver((entradas) => {
    visivel = !parado && entradas.at(-1)!.isIntersecting;
    if (visivel && !quadro) {
      ultimo = performance.now();
      quadro = requestAnimationFrame(animar);
    }
  });
  presenca.observe(canvas);

  return {
    focar(camada) {
      if (camada === foco) return;
      foco = camada;
      if (!parado) return;
      for (const i of CAMADAS) {
        z[i] = alturaAlvo(i);
        apagado[i] = apagadoAlvo(i);
      }
      pintar();
    },
    girar(novo) {
      anguloAlvo = novo;
    },
    atualizarCores() {
      paleta = montarPaleta(canvas);
      pintar();
    },
    destruir() {
      visivel = false;
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      presenca.disconnect();
      rotulos?.forEach((r) => r.classList.remove("on"));
    },
  };
}
