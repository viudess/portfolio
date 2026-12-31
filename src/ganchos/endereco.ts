import { useSyncExternalStore } from "react";

const ouvir = (avisar: () => void) => {
  addEventListener("hashchange", avisar);
  addEventListener("popstate", avisar);
  return () => {
    removeEventListener("hashchange", avisar);
    removeEventListener("popstate", avisar);
  };
};

/** O trecho depois de # no endereço, como "projeto-maratonai". */
export const useAncora = () =>
  useSyncExternalStore(
    ouvir,
    () => location.hash.slice(1),
    () => "",
  );

/** Tira a âncora do endereço sem rolar a página, o que mudar `location.hash` faria. */
export function limparAncora() {
  history.replaceState(null, "", location.pathname + location.search);
  dispatchEvent(new HashChangeEvent("hashchange"));
}
