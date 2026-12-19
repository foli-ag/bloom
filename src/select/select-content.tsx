import { Select as Ark } from "#ark/select"
import { omit, type Element } from "solid-js"
import { useListLoading } from "../internal/list-loading.jsx"
import { panelList } from "../internal/overlay.js"

export type SelectContentProps = Omit<Ark.ContentProps, "class"> & {
  class?: string | undefined
}

/**
 * The list of items, which scrolls inside the panel. The arrow keys move through it, Enter or a tap chooses. While the
 * options load it is marked busy and gives its place to the `Loading` rows.
 */
export function SelectContent(props: SelectContentProps): Element {
  const loading = useListLoading()
  return (
    <Ark.Content
      {...omit(props, "class", "children")}
      aria-busy={loading() ? "true" : undefined}
      class={panelList({ class: props.class })}
    >
      <Ark.List aria-busy={loading() ? "true" : undefined}>{props.children}</Ark.List>
    </Ark.Content>
  )
}
