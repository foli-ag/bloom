import { Select as Ark } from "#ark/select"
import type { Element } from "solid-js"

export type SelectItemContextProps = Ark.ItemContextProps

/** Ark's own: renders its children with the state of the item around it */
export function SelectItemContext(props: SelectItemContextProps): Element {
  return <Ark.ItemContext {...props} />
}
