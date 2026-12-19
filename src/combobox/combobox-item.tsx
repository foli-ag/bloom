import { Combobox as Ark } from "#ark/combobox"
import { omit, type Element } from "solid-js"
import { option } from "../internal/overlay.js"

export type ComboboxItemProps = Omit<Ark.ItemProps, "class"> & {
  class?: string | undefined
}

/** A row of the list, at least 48px tall, holding an `Item.Text` and an `Item.Indicator` */
export function ComboboxItem(props: ComboboxItemProps): Element {
  return <Ark.Item {...omit(props, "class")} class={option({ class: props.class })} />
}
