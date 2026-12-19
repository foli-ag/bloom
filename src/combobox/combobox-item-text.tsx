import { Combobox as Ark } from "#ark/combobox"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { optionText } from "../internal/overlay.js"

export type ComboboxItemTextProps = Omit<Ark.ItemTextProps, "class" | "children"> & {
  /** The item's words, usually its label */
  children: JSX.Element
  class?: string | undefined
}

export function ComboboxItemText(props: ComboboxItemTextProps): Element {
  return <Ark.ItemText {...omit(props, "class")} class={optionText({ class: props.class })} />
}
