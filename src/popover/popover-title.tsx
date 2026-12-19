import { Popover as Ark } from "#ark/popover"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type PopoverTitleProps = Omit<Ark.TitleProps, "class" | "children"> & {
  /** What the popover is about. It names the popover for a screen reader. */
  children: JSX.Element
  class?: string | undefined
}

export function PopoverTitle(props: PopoverTitleProps): Element {
  return <Ark.Title {...omit(props, "class")} class={title({ class: props.class })} />
}

const title = tv({ base: "text-lg font-semibold tracking-heading text-ink" })
