import { useSyncExternalStore } from "react";

export type Tema = "claro" | "escuro";

/** O atributo do <html> é a fonte da verdade: o script do index.html o define antes do React. */
const ler = (): Tema => (document.documentElement.dataset.tema === "claro" ? "claro" : "escuro");

const ouvir = (avisar: () => void) => {
  const observador = new MutationObserver(avisar);
  observador.observe(document.documentElement, { attributeFilter: ["data-tema"] });
  return () => observador.disconnect();
};

export const useTema = () => useSyncExternalStore(ouvir, ler, (): Tema => "escuro");

export function trocarTema() {
  const novo: Tema = ler() === "claro" ? "escuro" : "claro";
  document.documentElement.dataset.tema = novo;
  try {
    localStorage.setItem("tema", novo);
  } catch {
    // Sem armazenamento, o tema vale só para esta visita.
  }
}
