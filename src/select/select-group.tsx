import { Select as Ark } from "#ark/select"
import type { Element } from "solid-js"

export type SelectGroupProps = Ark.ItemGroupProps

/** Items under a `Group.Label`. It has no look of its own. */
export function SelectGroup(props: SelectGroupProps): Element {
  return <Ark.ItemGroup {...props} />
}
