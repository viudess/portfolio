import "@fontsource-variable/geist-mono/wght.css";
import "@fontsource-variable/mona-sans/wdth.css";
import "./estilos/index.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";

const raiz = document.getElementById("raiz")!;
const pagina = (
  <StrictMode>
    <App />
  </StrictMode>
);

// No build, o HTML já vem com o conteúdo. Em desenvolvimento, vem vazio.
if (raiz.firstElementChild) hydrateRoot(raiz, pagina);
else createRoot(raiz).render(pagina);
