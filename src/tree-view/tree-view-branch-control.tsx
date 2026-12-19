import { TreeView as Ark } from "#ark/tree-view"
import { omit, type Element } from "solid-js"
import { row } from "../internal/tree-view.js"

export type TreeViewBranchControlProps = Omit<Ark.NodeProps, "class"> & {
  class?: string | undefined
}

/** The branch's row, holding its `Branch.Indicator` and `Branch.Text`. A tap opens or closes it. */
export function TreeViewBranchControl(props: TreeViewBranchControlProps): Element {
  return (
    <Ark.Node onKeyDown={enterBranch} {...omit(props, "class", "children")} class={row({ class: props.class })}>
      <Ark.Cell class="flex min-w-0 flex-1 items-center gap-3">{props.children}</Ark.Cell>
    </Ark.Node>
  )
}

// In a single-column tree, Right on an open branch visits its first child.
function enterBranch(event: KeyboardEvent & { currentTarget: HTMLElement }) {
  const branch = event.currentTarget
  if (event.target !== branch || event.defaultPrevented || branch.getAttribute("aria-expanded") !== "true") return
  if (event.key !== (branch.dir === "rtl" ? "ArrowLeft" : "ArrowRight")) return
  const child = branch.parentElement?.querySelector<HTMLElement>(
    "[data-tree-view-node-group-content] [role=row]:not([data-disabled])",
  )
  if (!child) return
  event.preventDefault()
  event.stopPropagation()
  child.focus()
}
