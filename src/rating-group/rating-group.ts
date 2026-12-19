import { RatingGroup as Ark } from "#ark/rating-group"
import { RatingGroupItem } from "./rating-group-item.jsx"
import { RatingGroupItemContext } from "./rating-group-item-context.jsx"

export {
  RatingGroupControl as Control,
  type RatingGroupControlProps as ControlProps,
} from "./rating-group-control.jsx"
export type { RatingGroupItemProps as ItemProps } from "./rating-group-item.jsx"
export type { RatingGroupItemContextProps as ItemContextProps } from "./rating-group-item-context.jsx"
export { RatingGroupLabel as Label, type RatingGroupLabelProps as LabelProps } from "./rating-group-label.jsx"
export { RatingGroupRoot as Root, type RatingGroupRootProps as RootProps } from "./rating-group-root.jsx"
export {
  RatingGroupRootProvider as RootProvider,
  type RatingGroupRootProviderProps as RootProviderProps,
} from "./rating-group-root-provider.jsx"
export type ContextProps = Ark.ContextProps
export type HiddenInputProps = Ark.HiddenInputProps
export type HoverChangeDetails = Ark.HoverChangeDetails
export type ItemState = Ark.ItemState
export type ValueChangeDetails = Ark.ValueChangeDetails

export const Item = /* @__PURE__ */ Object.assign(RatingGroupItem, { Context: RatingGroupItemContext })

// Ark's own, with no look
export const Context: typeof Ark.Context = Ark.Context
export const HiddenInput: typeof Ark.HiddenInput = Ark.HiddenInput
