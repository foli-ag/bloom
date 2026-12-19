import { Drawer as Ark } from "#ark/drawer"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"
import { DrawerGrabber } from "./drawer-grabber.jsx"
import { DrawerGrabberIndicator } from "./drawer-grabber-indicator.jsx"

export { DrawerBackdrop as Backdrop, type DrawerBackdropProps as BackdropProps } from "./drawer-backdrop.jsx"
export { DrawerContent as Content, type DrawerContentProps as ContentProps } from "./drawer-content.jsx"
export {
  DrawerDescription as Description,
  type DrawerDescriptionProps as DescriptionProps,
} from "./drawer-description.jsx"
export type { DrawerGrabberProps as GrabberProps } from "./drawer-grabber.jsx"
export type { DrawerGrabberIndicatorProps as GrabberIndicatorProps } from "./drawer-grabber-indicator.jsx"
export { DrawerPositioner as Positioner, type DrawerPositionerProps as PositionerProps } from "./drawer-positioner.jsx"
export { DrawerRoot as Root, type DrawerRootProps as RootProps } from "./drawer-root.jsx"
export {
  DrawerRootProvider as RootProvider,
  type DrawerRootProviderProps as RootProviderProps,
} from "./drawer-root-provider.jsx"
export { DrawerTitle as Title, type DrawerTitleProps as TitleProps } from "./drawer-title.jsx"
export type ContextProps = Ark.ContextProps
export type OpenChangeDetails = Ark.OpenChangeDetails
export type SnapPoint = import("@zag-js/drawer").SnapPoint
export type SnapPointChangeDetails = Ark.SnapPointChangeDetails
export type SwipeDirection = import("@zag-js/drawer").SwipeDirection
export type TriggerValueChangeDetails = Ark.TriggerValueChangeDetails
export type TriggerProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.TriggerProps>
export type TriggerCloseProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.CloseTriggerProps>

export const Grabber = /* @__PURE__ */ Object.assign(DrawerGrabber, { Indicator: DrawerGrabberIndicator })

// Ark's own, with no look: render them as a `Button`
const Open = /* @__PURE__ */ part(Ark.Trigger)
export const Trigger = /* @__PURE__ */ Object.assign(Open, { Open, Close: /* @__PURE__ */ part(Ark.CloseTrigger) })
export const Context: typeof Ark.Context = Ark.Context
