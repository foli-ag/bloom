import { Drawer as Ark } from "#ark/drawer"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"

export { DialogActions as Actions, type DialogActionsProps as ActionsProps } from "./dialog-actions.jsx"
export { DialogBackdrop as Backdrop, type DialogBackdropProps as BackdropProps } from "./dialog-backdrop.jsx"
export { DialogContent as Content, type DialogContentProps as ContentProps } from "./dialog-content.jsx"
export {
  DialogDescription as Description,
  type DialogDescriptionProps as DescriptionProps,
} from "./dialog-description.jsx"
export { DialogPositioner as Positioner, type DialogPositionerProps as PositionerProps } from "./dialog-positioner.jsx"
export { DialogRoot as Root, type DialogRootProps as RootProps } from "./dialog-root.jsx"
export type { DialogPhone as Phone, DialogSize as Size } from "./dialog-look.js"
export {
  DialogRootProvider as RootProvider,
  type DialogRootProviderProps as RootProviderProps,
} from "./dialog-root-provider.jsx"
export { DialogTitle as Title, type DialogTitleProps as TitleProps } from "./dialog-title.jsx"
export type ContextProps = Ark.ContextProps
export type OpenChangeDetails = Ark.OpenChangeDetails
export type TriggerValueChangeDetails = Ark.TriggerValueChangeDetails
export type TriggerProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.TriggerProps>
export type TriggerCloseProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.CloseTriggerProps>

// Ark's own, with no look: render them as a `Button`. A dialog runs zag's drawer, so they are the drawer's.
const Open = /* @__PURE__ */ part(Ark.Trigger)
export const Trigger = /* @__PURE__ */ Object.assign(Open, { Open, Close: /* @__PURE__ */ part(Ark.CloseTrigger) })
export const Context: typeof Ark.Context = Ark.Context
