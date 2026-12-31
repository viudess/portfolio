import type { ComponentProps } from "react";

/** Link que abre em outra aba. */
export const Externo = (props: ComponentProps<"a">) => <a target="_blank" rel="noopener" {...props} />;
