import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import { Tooltip as Ark } from "#ark/tooltip"
import { TooltipArrow } from "./tooltip-arrow.jsx"
import { TooltipArrowTip } from "./tooltip-arrow-tip.jsx"

export type { TooltipArrowProps as ArrowProps } from "./tooltip-arrow.jsx"
export type { TooltipArrowTipProps as ArrowTipProps } from "./tooltip-arrow-tip.jsx"
export { TooltipContent as Content, type TooltipContentProps as ContentProps } from "./tooltip-content.jsx"
export {
  TooltipPositioner as Positioner,
  type TooltipPositionerProps as PositionerProps,
} from "./tooltip-positioner.jsx"
export { TooltipRoot as Root, type TooltipRootProps as RootProps } from "./tooltip-root.jsx"
export {
  TooltipRootProvider as RootProvider,
  type TooltipRootProviderProps as RootProviderProps,
} from "./tooltip-root-provider.jsx"
export type ContextProps = Ark.ContextProps
export type OpenChangeDetails = Ark.OpenChangeDetails
export type PositioningOptions = import("@zag-js/tooltip").PositioningOptions
export type TriggerValueChangeDetails = Ark.TriggerValueChangeDetails
export type TriggerProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.TriggerProps>

export const Arrow = /* @__PURE__ */ Object.assign(TooltipArrow, { Tip: TooltipArrowTip })

// Ark's own, with no look: render the trigger as the control it describes, usually a `Button`
export const Trigger = /* @__PURE__ */ part(Ark.Trigger)
export const Context: typeof Ark.Context = Ark.Context
