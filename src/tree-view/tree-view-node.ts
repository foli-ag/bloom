// A node is a branch or an item, so `Node` groups the parts that work inside both, as Ark does
import { TreeView as Ark } from "#ark/tree-view"
import { TreeViewNodeCheckbox } from "./tree-view-node-checkbox.jsx"
import { TreeViewNodeCheckboxIndicator } from "./tree-view-node-checkbox-indicator.jsx"

export { TreeViewNodeRenameInput as RenameInput } from "./tree-view-node-rename-input.jsx"

export const Checkbox = /* @__PURE__ */ Object.assign(TreeViewNodeCheckbox, {
  Indicator: TreeViewNodeCheckboxIndicator,
})

// Ark's own, with no element or look
export const Context: typeof Ark.NodeContext = Ark.NodeContext
export const Provider: typeof Ark.NodeProvider = Ark.NodeProvider
