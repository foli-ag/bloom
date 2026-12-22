import { Progress as Ark } from "#ark/progress"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type ProgressCircleRangeProps = Omit<Ark.CircleRangeProps, "class"> & {
  class?: string | undefined
}

/**
 * The arc the value fills, from the top, in the tone's fill, which is 3:1 against the track and the page. It closes on
 * the smooth spring, and its color eases when the tone changes. While the value is not known it is a quarter of the
 * ring, and the ring turns.
 *
 * A known value ends flat: round ends reach past it, and close the ring from about 96%.
 */
export function ProgressCircleRange(props: ProgressCircleRangeProps): Element {
  return <Ark.CircleRange {...omit(props, "class")} class={range({ class: props.class })} />
}

const range = tv({
  base: [
    "stroke-(--progress-fill) data-[state=indeterminate]:[stroke-linecap:round]",
    "transition-[stroke-dashoffset,stroke] duration-(--duration-smooth) ease-smooth",
    "data-[state=indeterminate]:[stroke-dasharray:calc(var(--circumference)*0.25)_var(--circumference)]",
  ],
})
