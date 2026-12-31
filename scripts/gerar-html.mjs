// Escreve o conteúdo já renderizado no HTML final. Assim a página aparece
// antes do JavaScript, e os buscadores leem tudo.
import { readFile, rm, writeFile } from "node:fs/promises";

const MARCA = "<!--conteudo-->";
const { renderizar } = await import("../dist-ssr/entrada-servidor.js");
const html = await readFile("dist/index.html", "utf8");
if (!html.includes(MARCA)) throw new Error(`Falta ${MARCA} em dist/index.html`);

await writeFile("dist/index.html", html.replace(MARCA, () => renderizar()));
await rm("dist-ssr", { recursive: true });
