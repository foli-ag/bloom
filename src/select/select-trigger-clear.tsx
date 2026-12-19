import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import { Select as Ark } from "#ark/select"
import type { Element } from "solid-js"

const Trigger = /* @__PURE__ */ part(Ark.ClearTrigger)

export type SelectTriggerClearProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.ClearTriggerProps>

/**
 * Empties the choice, and sends focus back to the field. It is hidden while nothing is chosen. Ark's own, with no
 * look: render it as a quiet `Button` with its words.
 */
export function SelectTriggerClear<As extends ValidComponent = "button">(props: SelectTriggerClearProps<As>): Element {
  return <Trigger {...props} />
}
