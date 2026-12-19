import { Combobox as Ark } from "#ark/combobox"
import { omit, type Element } from "solid-js"

export type ComboboxGroupProps = Omit<Ark.ItemGroupProps, "class"> & {
  class?: string | undefined
}

/** Items under a `Group.Label`. It has no look of its own. */
export function ComboboxGroup(props: ComboboxGroupProps): Element {
  return <Ark.ItemGroup {...omit(props, "class")} class={props.class} />
}
