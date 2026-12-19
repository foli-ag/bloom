import { PinInput as Ark } from "#ark/pin-input"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { fieldLabel } from "../internal/field.js"

export type PinInputLabelProps = Omit<Ark.LabelProps, "class" | "children"> & {
  /** What the code is, such as "Code reçu par SMS" */
  children: JSX.Element
  class?: string | undefined
}

export function PinInputLabel(props: PinInputLabelProps): Element {
  return <Ark.Label {...omit(props, "class")} class={fieldLabel({ class: props.class })} />
}
