import { Tooltip as Ark } from "#ark/tooltip"
import { omit, type Element } from "solid-js"

export type TooltipArrowTipProps = Omit<Ark.ArrowTipProps, "class" | "children"> & {
  class?: string | undefined
}

/** The point itself, in the tooltip's ink */
export function TooltipArrowTip(props: TooltipArrowTipProps): Element {
  return <Ark.ArrowTip {...omit(props, "class")} class={props.class} />
}
