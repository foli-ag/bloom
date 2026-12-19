import {
  useTreeView as useArkTreeView,
  type TreeNode,
  type UseTreeViewProps,
  type UseTreeViewReturn,
} from "#ark/tree-view"

/**
 * Zag names the tree "Tree View" and the rename field "Rename tree item" in English. Empty, the tree takes its name
 * from its `Label` and the rename field from its own `aria-label`.
 */
export const translations = { treeLabel: "", renameInputLabel: "" }

/** Ark's `useTreeView`, for a `TreeView.RootProvider`, with zag's English labels emptied as `TreeView.Root` does */
export function useTreeView<T extends TreeNode = TreeNode>(
  props: UseTreeViewProps<T> | (() => UseTreeViewProps<T>),
): UseTreeViewReturn<T> {
  return useArkTreeView<T>(() => ({ ...(typeof props === "function" ? props() : props), translations }))
}
