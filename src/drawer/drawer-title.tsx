import { Drawer as Ark } from "#ark/drawer"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type DrawerTitleProps = Omit<Ark.TitleProps, "class" | "children"> & {
  /** What the drawer is about. It is the drawer's name for a screen reader, so it is required. */
  children: JSX.Element
  class?: string | undefined
}

export function DrawerTitle(props: DrawerTitleProps): Element {
  return <Ark.Title {...omit(props, "class")} class={title({ class: props.class })} />
}

const title = tv({ base: "text-xl font-semibold tracking-heading text-ink" })
