import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import { NumberInput as Ark } from "#ark/number-input"
import { omit, untrack, type Element } from "solid-js"
import { StepperTriggerContent, stepperTrigger } from "./number-input-trigger-part.jsx"
import { useNumberInputVariant } from "./number-input-variant.js"

const Trigger = /* @__PURE__ */ part(Ark.DecrementTrigger)
export type NumberInputTriggerDecrementProps<As extends ValidComponent = "button"> = ArkProps<
  As,
  Ark.DecrementTriggerProps
>

/**
 * Takes a step off the value, and keeps taking while held. In a `field` control it is Ark's own, with no look: render it as a `Button` with words or a mark and
 * an `aria-label`. In a `stepper` it is the stepper's own end, drawn with a −: its children are the words that name it.
 */
export function NumberInputTriggerDecrement<As extends ValidComponent = "button">(
  props: NumberInputTriggerDecrementProps<As>,
): Element {
  const variant = useNumberInputVariant()
  if (untrack(variant) !== "stepper") return <Trigger {...props} />
  const own = props as Ark.DecrementTriggerProps & { class?: string }
  return (
    <Trigger {...omit(own, "class", "children")} class={stepperTrigger({ class: own.class })}>
      <StepperTriggerContent mark="minus">{own.children}</StepperTriggerContent>
    </Trigger>
  )
}
