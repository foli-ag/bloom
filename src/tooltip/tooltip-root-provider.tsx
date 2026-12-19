import { Tooltip as Ark } from "#ark/tooltip"
import type { Element } from "solid-js"

export type TooltipRootProviderProps = Omit<Ark.RootProviderProps, "lazyMount" | "unmountOnExit">

/** A root for a tooltip made with `useTooltip`, whose state the app then reads and sets from outside it */
export function TooltipRootProvider(props: TooltipRootProviderProps): Element {
  return <Ark.RootProvider {...props} lazyMount unmountOnExit />
}
