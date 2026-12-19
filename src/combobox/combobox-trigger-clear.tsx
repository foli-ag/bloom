import { Combobox as Ark } from "#ark/combobox"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import type { Element } from "solid-js"

const Trigger = /* @__PURE__ */ part(Ark.ClearTrigger)

export type ComboboxTriggerClearProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.ClearTriggerProps>

/**
 * Empties the choice and the field, and is hidden while nothing is chosen. Ark's own, with no look: render it as a
 * quiet `Button` with its words.
 */
export function ComboboxTriggerClear<As extends ValidComponent = "button">(
  props: ComboboxTriggerClearProps<As>,
): Element {
  return <Trigger {...props} />
}
