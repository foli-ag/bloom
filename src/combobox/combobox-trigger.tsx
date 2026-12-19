import { Combobox as Ark } from "#ark/combobox"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import type { Element } from "solid-js"

const Trigger = /* @__PURE__ */ part(Ark.Trigger)

export type ComboboxTriggerProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.TriggerProps>

/**
 * Opens and closes the list. Ark's own, with no look; the field opens it on a tap already, so most fields leave it
 * out and show an `Indicator`.
 */
export function ComboboxTrigger<As extends ValidComponent = "button">(props: ComboboxTriggerProps<As>): Element {
  return <Trigger {...props} />
}
