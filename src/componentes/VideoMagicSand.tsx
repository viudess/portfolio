import { useState } from "react";
import { MAGIC_SAND } from "../dados/projetos.ts";
import quadro from "../imagens/magic-sand-video.webp";

/** O LinkedIn só é carregado quando a pessoa pede o vídeo. */
export function VideoMagicSand() {
  const [aberto, setAberto] = useState(false);

  if (aberto) return <iframe src={MAGIC_SAND.video} title="Vídeo do Magic Sand no LinkedIn" allowFullScreen />;

  return (
    <button type="button" className="video" onClick={() => setAberto(true)}>
      <img src={quadro} width="709" height="1280" loading="lazy" alt="" />
      <span>Assistir ao vídeo</span>
    </button>
  );
}
