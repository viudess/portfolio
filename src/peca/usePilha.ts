import { useEffect, useRef, type RefObject } from "react";
import { useMenosMovimento } from "../ganchos/navegador.ts";
import { useTema } from "../ganchos/tema.ts";
import { criarPilha, type Pilha } from "./pilha.ts";

interface Opcoes {
  vao: number;
  abertura?: number;
  foco: number;
  /** Quanto o ponteiro inclina a peça, de ponta a ponta da janela. */
  giro: number;
  /** Elemento cujos links acompanham as placas. */
  rotulos?: RefObject<HTMLElement | null>;
}

/** Liga a peça 3D ao ciclo de vida do React, ao tema e ao ponteiro. */
export function usePilha(canvas: RefObject<HTMLCanvasElement | null>, { vao, abertura, foco, giro, rotulos }: Opcoes) {
  const pilha = useRef<Pilha | null>(null);
  const parado = useMenosMovimento();
  const tema = useTema();

  useEffect(() => {
    if (!canvas.current) return;
    const links = rotulos?.current ? [...rotulos.current.querySelectorAll("a")] : undefined;
    const nova = criarPilha(canvas.current, { vao, abertura, parado, rotulos: links });
    pilha.current = nova;
    const inclinar = (e: PointerEvent) => {
      if (e.pointerType !== "touch") nova.girar((e.clientX / innerWidth - 0.5) * -giro);
    };
    const secao = canvas.current.closest("section");
    secao?.addEventListener("pointermove", inclinar);
    return () => {
      secao?.removeEventListener("pointermove", inclinar);
      nova.destruir();
      pilha.current = null;
    };
  }, [canvas, rotulos, vao, abertura, giro, parado]);

  // `parado` recria a peça, que precisa receber o foco de novo.
  useEffect(() => pilha.current?.focar(foco), [foco, parado]);
  useEffect(() => pilha.current?.atualizarCores(), [tema]);
}
