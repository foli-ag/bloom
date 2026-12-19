import { Drawer as Ark } from "#ark/drawer"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type DialogDescriptionProps = Omit<Ark.DescriptionProps, "class"> & {
  class?: string | undefined
}

/** A sentence or two under the title, read out with it when the dialog opens */
export function DialogDescription(props: DialogDescriptionProps): Element {
  return <Ark.Description {...omit(props, "class")} class={description({ class: props.class })} />
}

// Right under the title it sits half a gap closer, so the two read as one heading above what follows
const description = tv({
  base: "text-base text-muted [[data-drawer-content]>[data-drawer-title]+&]:-mt-2",
})
