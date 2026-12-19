import { HoverCard as Ark } from "#ark/hover-card"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import { HoverCardArrow } from "./hover-card-arrow.jsx"
import { HoverCardArrowTip } from "./hover-card-arrow-tip.jsx"

export type { HoverCardArrowProps as ArrowProps } from "./hover-card-arrow.jsx"
export type { HoverCardArrowTipProps as ArrowTipProps } from "./hover-card-arrow-tip.jsx"
export { HoverCardContent as Content, type HoverCardContentProps as ContentProps } from "./hover-card-content.jsx"
export {
  HoverCardPositioner as Positioner,
  type HoverCardPositionerProps as PositionerProps,
} from "./hover-card-positioner.jsx"
export { HoverCardRoot as Root, type HoverCardRootProps as RootProps } from "./hover-card-root.jsx"
export {
  HoverCardRootProvider as RootProvider,
  type HoverCardRootProviderProps as RootProviderProps,
} from "./hover-card-root-provider.jsx"
export type ContextProps = Ark.ContextProps
export type OpenChangeDetails = Ark.OpenChangeDetails
export type PositioningOptions = import("@zag-js/hover-card").PositioningOptions
export type TriggerValueChangeDetails = Ark.TriggerValueChangeDetails
export type TriggerProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.TriggerProps>

export const Arrow = /* @__PURE__ */ Object.assign(HoverCardArrow, { Tip: HoverCardArrowTip })

// Ark's own, with no look: render the trigger as the link it is about
export const Trigger = /* @__PURE__ */ part(Ark.Trigger)
export const Context: typeof Ark.Context = Ark.Context
