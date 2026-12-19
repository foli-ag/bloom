import { HoverCard as Ark } from "#ark/hover-card"
import { omit, type Element } from "solid-js"

export type HoverCardArrowProps = Omit<Ark.ArrowProps, "class"> & {
  /** An `Arrow.Tip` */
  children?: Element
  class?: string | undefined
}

/** Points at the trigger. Zag places and sizes it, so it has no look of its own: the tip carries the card's edge. */
export function HoverCardArrow(props: HoverCardArrowProps): Element {
  return <Ark.Arrow {...omit(props, "class")} class={props.class} />
}
