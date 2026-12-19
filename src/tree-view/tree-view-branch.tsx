import { TreeView as Ark } from "#ark/tree-view"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type TreeViewBranchProps = Omit<Ark.NodeGroupProps, "class"> & {
  class?: string | undefined
}

/** A node with children: its `Branch.Control` row, and its `Branch.Content` under it while open */
export function TreeViewBranch(props: TreeViewBranchProps): Element {
  return <Ark.NodeGroup {...omit(props, "class")} class={branch({ class: props.class })} />
}

// No gap under the row: the content keeps its own, inside what folds
const branch = tv({ base: "flex flex-col outline-none" })
