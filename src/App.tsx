import { Competencias } from "./componentes/Competencias.tsx";
import { Conquistas } from "./componentes/Conquistas.tsx";
import { Contato } from "./componentes/Contato.tsx";
import { Externo } from "./componentes/Externo.tsx";
import { Heroi } from "./componentes/Heroi.tsx";
import { Projetos } from "./componentes/Projetos.tsx";
import { Sobre } from "./componentes/Sobre.tsx";
import { Topo } from "./componentes/Topo.tsx";
import { Trajetoria } from "./componentes/Trajetoria.tsx";

export const App = () => (
  <>
    <a className="bt pular" href="#conteudo">Pular para o conteúdo</a>
    <Topo />
    <main id="conteudo">
      <Heroi />
      <Sobre />
      <Projetos />
      <Competencias />
      <Trajetoria />
      <Conquistas />
      <Contato />
    </main>
    <footer className="rod">
      Eduardo Viudes Chorro, São Paulo. Feito com React e TypeScript,{" "}
      <Externo href="https://github.com/viudess/portfolio">com o código aberto</Externo>.
    </footer>
  </>
);
