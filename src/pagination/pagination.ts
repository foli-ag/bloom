import { Pagination as Ark } from "#ark/pagination"

export {
  PaginationEllipsis as Ellipsis,
  type PaginationEllipsisProps as EllipsisProps,
} from "./pagination-ellipsis.jsx"
export { PaginationItem as Item, type PaginationItemProps as ItemProps } from "./pagination-item.jsx"
export {
  PaginationProgressText as ProgressText,
  type PaginationProgressTextProps as ProgressTextProps,
  type PaginationProgressTextDetails as ProgressTextDetails,
} from "./pagination-progress-text.jsx"
export { PaginationRoot as Root, type PaginationRootProps as RootProps } from "./pagination-root.jsx"
export type { PaginationCompact as Compact } from "./pagination-look.js"
export {
  PaginationRootProvider as RootProvider,
  type PaginationRootProviderProps as RootProviderProps,
} from "./pagination-root-provider.jsx"
export type { PaginationTranslations as Translations } from "./use-pagination.js"
export type ContextProps = Ark.ContextProps
export type ItemLabelDetails = Ark.ItemLabelDetails
export type PageChangeDetails = Ark.PageChangeDetails
export type PageSizeChangeDetails = Ark.PageSizeChangeDetails
export type PageUrlDetails = Ark.PageUrlDetails
export type Pages = ReturnType<import("#ark/pagination").UsePaginationReturn>["pages"]

// Ark's own, with no look. The triggers render as a `Button` with words.
export * as Trigger from "./pagination-trigger.js"
export const Context: typeof Ark.Context = Ark.Context
