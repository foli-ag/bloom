import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import { NumberInput as Ark } from "#ark/number-input"
import { omit, untrack, type Element } from "solid-js"
import { StepperTriggerContent, stepperTrigger } from "./number-input-trigger-part.jsx"
import { useNumberInputVariant } from "./number-input-variant.js"

const Trigger = /* @__PURE__ */ part(Ark.IncrementTrigger)
export type NumberInputTriggerIncrementProps<As extends ValidComponent = "button"> = ArkProps<
  As,
  Ark.IncrementTriggerProps
>

/**
 * Adds a step to the value, and keeps adding while held. In a `field` control it is Ark's own, with no look: render it as a `Button` with words or a mark and
 * an `aria-label`. In a `stepper` it is the stepper's own end, drawn with a +: its children are the words that name it.
 */
export function NumberInputTriggerIncrement<As extends ValidComponent = "button">(
  props: NumberInputTriggerIncrementProps<As>,
): Element {
  const variant = useNumberInputVariant()
  if (untrack(variant) !== "stepper") return <Trigger {...props} />
  const own = props as Ark.IncrementTriggerProps & { class?: string }
  return (
    <Trigger {...omit(own, "class", "children")} class={stepperTrigger({ class: own.class })}>
      <StepperTriggerContent mark="plus">{own.children}</StepperTriggerContent>
    </Trigger>
  )
}
