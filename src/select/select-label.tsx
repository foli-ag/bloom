import { Select as Ark } from "#ark/select"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { fieldLabel } from "../internal/field.js"

export type SelectLabelProps = Omit<Ark.LabelProps, "class" | "children"> & {
  /** What is chosen, such as "Culture". It names the field, so it is required. */
  children: JSX.Element
  class?: string | undefined
}

export function SelectLabel(props: SelectLabelProps): Element {
  return <Ark.Label {...omit(props, "class")} class={fieldLabel({ class: props.class })} />
}
