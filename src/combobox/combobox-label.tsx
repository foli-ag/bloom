import { Combobox as Ark } from "#ark/combobox"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { fieldLabel } from "../internal/field.js"

export type ComboboxLabelProps = Omit<Ark.LabelProps, "class" | "children"> & {
  /** What is looked for, such as "Commune". It names the field, so it is required. */
  children: JSX.Element
  class?: string | undefined
}

export function ComboboxLabel(props: ComboboxLabelProps): Element {
  return <Ark.Label {...omit(props, "class")} class={fieldLabel({ class: props.class })} />
}
