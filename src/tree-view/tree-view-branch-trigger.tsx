import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import { TreeView as Ark } from "#ark/tree-view"
import type { Element } from "solid-js"

const Trigger = /* @__PURE__ */ part(Ark.NodeExpandTrigger, "button")

export type TreeViewBranchTriggerProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.NodeExpandTriggerProps>

/**
 * Opens or closes its branch, for a button of the app's own inside the row. Ark's own, with no look: render it as a
 * `Button` with words. `Branch.Control` already opens the branch, so most trees do not need it.
 */
export function TreeViewBranchTrigger<As extends ValidComponent = "button">(
  props: TreeViewBranchTriggerProps<As>,
): Element {
  return <Trigger {...props} />
}
