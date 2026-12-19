import { TreeView as Ark } from "#ark/tree-view"
import { omit, type Element } from "solid-js"
import { row } from "../internal/tree-view.js"

export type TreeViewItemProps = Omit<Ark.NodeProps, "class"> & {
  class?: string | undefined
}

/**
 * A node with no children, a row holding its `Item.Text` and `Item.Indicator`. A tap selects it. Its words start where
 * a branch's do at the same level, after the room of a chevron.
 */
export function TreeViewItem(props: TreeViewItemProps): Element {
  return (
    <Ark.Node {...omit(props, "class", "children")} class={row({ leaf: true, class: props.class })}>
      <Ark.Cell class="flex min-w-0 flex-1 items-center gap-3">{props.children}</Ark.Cell>
    </Ark.Node>
  )
}
