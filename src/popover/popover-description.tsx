import { Popover as Ark } from "#ark/popover"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type PopoverDescriptionProps = Omit<Ark.DescriptionProps, "class"> & {
  class?: string | undefined
}

export function PopoverDescription(props: PopoverDescriptionProps): Element {
  return <Ark.Description {...omit(props, "class")} class={description({ class: props.class })} />
}

const description = tv({ base: "text-base text-muted" })
