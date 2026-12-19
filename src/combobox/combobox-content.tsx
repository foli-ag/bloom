import { Combobox as Ark } from "#ark/combobox"
import { omit, type Element } from "solid-js"
import { useListLoading } from "../internal/list-loading.jsx"
import { panelList } from "../internal/overlay.js"

export type ComboboxContentProps = Omit<Ark.ContentProps, "class"> & {
  class?: string | undefined
}

/**
 * The rows, which scroll inside the panel. It is hidden while nothing matches, and marked busy while the options load,
 * when it gives its place to the `Loading` rows.
 */
export function ComboboxContent(props: ComboboxContentProps): Element {
  const loading = useListLoading()
  return (
    <Ark.Content
      {...omit(props, "class", "children")}
      aria-busy={loading() ? "true" : undefined}
      class="flex min-h-0 flex-col data-empty:invisible data-empty:absolute data-[state=closed]:animate-hold"
    >
      <Ark.List aria-busy={loading() ? "true" : undefined} class={panelList({ class: props.class })}>
        {props.children}
      </Ark.List>
    </Ark.Content>
  )
}
