import { useSyncExternalStore } from "react";

const nunca = () => () => {};

/** Falso no HTML gerado no build e na hidratação; verdadeiro logo depois. */
export const useNoNavegador = () =>
  useSyncExternalStore(
    nunca,
    () => true,
    () => false,
  );

const CONSULTA = "(prefers-reduced-motion: reduce)";
const ouvirMovimento = (avisar: () => void) => {
  const consulta = matchMedia(CONSULTA);
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
};

/** A pessoa pediu menos movimento no sistema dela? */
export const useMenosMovimento = () =>
  useSyncExternalStore(
    ouvirMovimento,
    () => matchMedia(CONSULTA).matches,
    () => false,
  );
