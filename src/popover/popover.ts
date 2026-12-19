import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import { Popover as Ark } from "#ark/popover"

export { PopoverActions as Actions, type PopoverActionsProps as ActionsProps } from "./popover-actions.jsx"
export { PopoverContent as Content, type PopoverContentProps as ContentProps } from "./popover-content.jsx"
export {
  PopoverDescription as Description,
  type PopoverDescriptionProps as DescriptionProps,
} from "./popover-description.jsx"
export { PopoverIndicator as Indicator, type PopoverIndicatorProps as IndicatorProps } from "./popover-indicator.jsx"
export {
  PopoverPositioner as Positioner,
  type PopoverPositionerProps as PositionerProps,
} from "./popover-positioner.jsx"
export { PopoverRoot as Root, type PopoverRootProps as RootProps } from "./popover-root.jsx"
export { PopoverTitle as Title, type PopoverTitleProps as TitleProps } from "./popover-title.jsx"
export type AnchorProps<As extends ValidComponent = "div"> = ArkProps<As, Ark.AnchorProps>
export type ContextProps = Ark.ContextProps
export type OpenChangeDetails = Ark.OpenChangeDetails
export type PositioningOptions = import("@zag-js/popover").PositioningOptions
export type RootProviderProps = Ark.RootProviderProps
export type TriggerProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.TriggerProps>
export type TriggerCloseProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.CloseTriggerProps>

// Ark's own, with no look. A trigger renders as a `Button`.
export const Anchor = /* @__PURE__ */ part(Ark.Anchor, "div")
export const Context: typeof Ark.Context = Ark.Context
export const RootProvider: typeof Ark.RootProvider = Ark.RootProvider
const Open = /* @__PURE__ */ part(Ark.Trigger)
export const Trigger = /* @__PURE__ */ Object.assign(Open, { Open, Close: /* @__PURE__ */ part(Ark.CloseTrigger) })
