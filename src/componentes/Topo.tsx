import { useEffect, useState } from "react";
import { trocarTema, useTema } from "../ganchos/tema.ts";

const SECOES = [
  ["sobre", "Sobre"],
  ["projetos", "Projetos"],
  ["competencias", "Competências"],
  ["trajetoria", "Trajetória"],
  ["conquistas", "Conquistas"],
  ["contato", "Contato"],
] as const;

/** A seção que está no meio da tela. */
function useSecaoAtual() {
  const [atual, setAtual] = useState("");
  useEffect(() => {
    const olho = new IntersectionObserver(
      (entradas) => {
        const entrou = entradas.find((e) => e.isIntersecting);
        if (entrou) setAtual(entrou.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main > section").forEach((s) => olho.observe(s));
    return () => olho.disconnect();
  }, []);
  return atual;
}

export function Topo() {
  const atual = useSecaoAtual();
  const tema = useTema();
  return (
    <header className="topo">
      <a href="#inicio">Eduardo Viudes</a>
      <nav aria-label="Seções">
        {SECOES.map(([id, nome]) => (
          <a key={id} href={`#${id}`} aria-current={atual === id ? "true" : undefined}>
            {nome}
          </a>
        ))}
      </nav>
      <button className="bt" type="button" onClick={trocarTema}>
        {tema === "claro" ? "Tema escuro" : "Tema claro"}
      </button>
    </header>
  );
}
