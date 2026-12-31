import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App.tsx";

/** Usada só no build, por scripts/gerar-html.mjs. */
export const renderizar = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
