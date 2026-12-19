import { TreeView as Ark } from "#ark/tree-view"
import { TreeViewBranch } from "./tree-view-branch.jsx"
import { TreeViewBranchContent } from "./tree-view-branch-content.jsx"
import { TreeViewBranchControl } from "./tree-view-branch-control.jsx"
import { TreeViewBranchIndentGuide } from "./tree-view-branch-indent-guide.jsx"
import { TreeViewBranchIndicator } from "./tree-view-branch-indicator.jsx"
import { TreeViewBranchText } from "./tree-view-branch-text.jsx"
import { TreeViewBranchTrigger } from "./tree-view-branch-trigger.jsx"
import { TreeViewItem } from "./tree-view-item.jsx"
import { TreeViewItemIndicator } from "./tree-view-item-indicator.jsx"
import { TreeViewItemText } from "./tree-view-item-text.jsx"

export type { TreeViewBranchProps as BranchProps } from "./tree-view-branch.jsx"
export type { TreeViewBranchContentProps as BranchContentProps } from "./tree-view-branch-content.jsx"
export type { TreeViewBranchControlProps as BranchControlProps } from "./tree-view-branch-control.jsx"
export type { TreeViewBranchIndentGuideProps as BranchIndentGuideProps } from "./tree-view-branch-indent-guide.jsx"
export type { TreeViewBranchIndicatorProps as BranchIndicatorProps } from "./tree-view-branch-indicator.jsx"
export type { TreeViewBranchTextProps as BranchTextProps } from "./tree-view-branch-text.jsx"
export type { TreeViewBranchTriggerProps as BranchTriggerProps } from "./tree-view-branch-trigger.jsx"
export type { TreeViewItemProps as ItemProps } from "./tree-view-item.jsx"
export type { TreeViewItemIndicatorProps as ItemIndicatorProps } from "./tree-view-item-indicator.jsx"
export type { TreeViewItemTextProps as ItemTextProps } from "./tree-view-item-text.jsx"
export { TreeViewLabel as Label, type TreeViewLabelProps as LabelProps } from "./tree-view-label.jsx"
export type { TreeViewNodeCheckboxProps as NodeCheckboxProps } from "./tree-view-node-checkbox.jsx"
export type { TreeViewNodeRenameInputProps as NodeRenameInputProps } from "./tree-view-node-rename-input.jsx"
export { TreeViewRoot as Root, type TreeViewRootProps as RootProps } from "./tree-view-root.jsx"
export { TreeViewTree as Tree, type TreeViewTreeProps as TreeProps } from "./tree-view-tree.jsx"
export type ContextProps = Ark.ContextProps<any>
export type NodeContextProps = Ark.NodeContextProps
export type NodeProviderProps = Ark.NodeProviderProps<any>
export type CheckedChangeDetails = Ark.CheckedChangeDetails
export type CheckedState = import("@zag-js/tree-view").CheckedState
export type ExpandedChangeDetails = Ark.ExpandedChangeDetails
export type FocusChangeDetails = Ark.FocusChangeDetails
export type LoadChildrenCompleteDetails = Ark.LoadChildrenCompleteDetails
export type LoadChildrenDetails = Ark.LoadChildrenDetails
export type LoadChildrenErrorDetails = Ark.LoadChildrenErrorDetails
export type NodeProps = import("@zag-js/tree-view").NodeProps
export type NodeState = Ark.NodeState
export type RenameCompleteDetails = Ark.RenameCompleteDetails
export type RenameStartDetails = Ark.RenameStartDetails
export type SelectionChangeDetails = Ark.SelectionChangeDetails

export const Branch = /* @__PURE__ */ Object.assign(TreeViewBranch, {
  Control: TreeViewBranchControl,
  Indicator: TreeViewBranchIndicator,
  Text: TreeViewBranchText,
  Trigger: TreeViewBranchTrigger,
  Content: TreeViewBranchContent,
  IndentGuide: TreeViewBranchIndentGuide,
})

export const Item = /* @__PURE__ */ Object.assign(TreeViewItem, {
  Text: TreeViewItemText,
  Indicator: TreeViewItemIndicator,
})

export * as Node from "./tree-view-node.js"

export {
  TreeViewRootProvider as RootProvider,
  type TreeViewRootProviderProps as RootProviderProps,
} from "./tree-view-root-provider.jsx"

// Ark's own, with no look
export const Context: typeof Ark.Context = Ark.Context
