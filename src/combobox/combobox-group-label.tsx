import { Combobox as Ark } from "#ark/combobox"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { groupLabel } from "../internal/overlay.js"

export type ComboboxGroupLabelProps = Omit<Ark.ItemGroupLabelProps, "class" | "children"> & {
  /** The heading of the group */
  children: JSX.Element
  class?: string | undefined
}

export function ComboboxGroupLabel(props: ComboboxGroupLabelProps): Element {
  return <Ark.ItemGroupLabel {...omit(props, "class")} class={groupLabel({ class: props.class })} />
}
