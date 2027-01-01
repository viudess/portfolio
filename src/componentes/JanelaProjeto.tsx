import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { limparAncora, useAncora } from "../ganchos/endereco.ts";

/** Detalhes de um projeto. O endereço decide se está aberta, então dá para compartilhar o link. */
export function JanelaProjeto({ id, nome, children }: { id: string; nome: string; children: ReactNode }) {
  const janela = useRef<HTMLDialogElement>(null);
  const aberta = useAncora() === id;

  useEffect(() => {
    const d = janela.current;
    if (!d) return;
    if (aberta && !d.open) {
      d.showModal();
      d.scrollTop = 0;
    } else if (!aberta && d.open) d.close();
  }, [aberta]);

  const fecharNoFundo = (e: MouseEvent) => {
    // O conteúdo cobre a janela inteira: um clique nela mesma só acontece no fundo.
    if (e.target === janela.current) limparAncora();
  };

  const aoFechar = () => {
    // Fechada, a janela some, mas um vídeo continuaria tocando.
    janela.current?.querySelectorAll("video").forEach((v) => v.pause());
    if (aberta) limparAncora();
  };

  return (
    <dialog
      ref={janela}
      id={id}
      className="projeto"
      aria-label={nome}
      tabIndex={-1}
      onClick={fecharNoFundo}
      onClose={aoFechar}
    >
      <div className="barra">
        <button className="bt" type="button" onClick={limparAncora}>
          Fechar
        </button>
      </div>
      {children}
    </dialog>
  );
}
