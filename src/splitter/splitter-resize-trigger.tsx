import { Splitter as Ark } from "#ark/splitter"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type SplitterResizeTriggerProps = Omit<Ark.ResizeTriggerProps, "class" | "aria-label"> & {
  /**
   * What the split sets, such as "Largeur de la carte". A separator takes no name from what it holds, so it is
   * required.
   */
  "aria-label": string
  class?: string | undefined
}

/**
 * The bar between two panels, 12px wide in the layout. Its target reaches 48px across, over the edges of both panels,
 * so a finger or a shaky pointer finds it. It darkens under the pointer and while dragged.
 */
export function SplitterResizeTrigger(props: SplitterResizeTriggerProps): Element {
  return <Ark.ResizeTrigger {...omit(props, "class")} class={trigger({ class: props.class })} />
}

const trigger = tv({
  base: [
    "group/trigger relative z-10 flex items-center justify-center bg-neutral-pressed",
    // Its edges are the bar's own grey, and part the panels once more contrast darkens them. The bar stays pale then, as
    // the grip on it would not show on a dark one.
    "border-border data-[orientation=horizontal]:border-x data-[orientation=vertical]:border-y",
    // Its color eases and its focus ring does not: a ring has to be there at once
    "transition-[background-color] duration-(--duration-smooth) ease-smooth",
    "before:absolute before:content-['']",
    "data-[orientation=horizontal]:w-3 data-[orientation=horizontal]:before:inset-y-0",
    "data-[orientation=horizontal]:before:-inset-x-[19px]",
    "data-[orientation=vertical]:h-3 data-[orientation=vertical]:before:inset-x-0",
    "data-[orientation=vertical]:before:-inset-y-[19px]",
    "hover:bg-[color-mix(in_oklab,var(--color-neutral-soft),var(--color-ink)_16%)] data-dragging:bg-primary-soft",
    // The browser focuses the bar itself when it is pressed, which does not ring it, so the ring is the keyboard's alone
    "focus-ring",
    "data-disabled:bg-disabled",
  ],
})
