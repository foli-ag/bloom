import { Select as Ark } from "#ark/select"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { optionText } from "../internal/overlay.js"

export type SelectItemTextProps = Omit<Ark.ItemTextProps, "class" | "children"> & {
  /** The item's words, usually its label */
  children: JSX.Element
  class?: string | undefined
}

export function SelectItemText(props: SelectItemTextProps): Element {
  return <Ark.ItemText {...omit(props, "class")} class={optionText({ class: props.class })} />
}
