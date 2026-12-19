import { Tooltip as Ark } from "#ark/tooltip"
import { omit, type Element } from "solid-js"

export type TooltipArrowProps = Omit<Ark.ArrowProps, "class"> & {
  /** An `Arrow.Tip` */
  children?: Element
  class?: string | undefined
}

/** Points at the trigger. Zag places and sizes it, so it has no look of its own: the tip carries the color. */
export function TooltipArrow(props: TooltipArrowProps): Element {
  return <Ark.Arrow {...omit(props, "class")} class={props.class} />
}
