import { useEffect, useRef, useState } from "react";
import { PERFIL } from "../dados/perfil.ts";
import { Externo } from "./Externo.tsx";

export function Contato() {
  const [aviso, setAviso] = useState("");
  const email = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!aviso) return;
    const relogio = setTimeout(() => setAviso(""), 2000);
    return () => clearTimeout(relogio);
  }, [aviso]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(PERFIL.email);
      setAviso("E-mail copiado");
    } catch {
      // Sem permissão para copiar, deixa o texto selecionado.
      if (email.current) getSelection()?.selectAllChildren(email.current);
      setAviso("E-mail selecionado");
    }
  };

  return (
    <section className="faixa" id="contato">
      <h2>Vamos conversar?</h2>
      <p>Procuro uma vaga de desenvolvedor júnior. Escreva por e-mail ou me chame no LinkedIn.</p>
      <a id="email" ref={email} href={`mailto:${PERFIL.email}`}>{PERFIL.email}</a>
      <div className="bts">
        <button className="bt" type="button" onClick={copiar}>{aviso || "Copiar e-mail"}</button>
        <Externo className="bt" href={PERFIL.linkedin}>LinkedIn</Externo>
        <Externo className="bt" href={PERFIL.github}>GitHub</Externo>
      </div>
      <span className="so-leitor" role="status">{aviso}</span>
    </section>
  );
}
