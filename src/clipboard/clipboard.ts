import { Clipboard as Ark } from "#ark/clipboard"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"

export { ClipboardControl as Control, type ClipboardControlProps as ControlProps } from "./clipboard-control.jsx"
export {
  ClipboardIndicator as Indicator,
  type ClipboardIndicatorProps as IndicatorProps,
} from "./clipboard-indicator.jsx"
export { ClipboardInput as Input, type ClipboardInputProps as InputProps } from "./clipboard-input.jsx"
export { ClipboardLabel as Label, type ClipboardLabelProps as LabelProps } from "./clipboard-label.jsx"
export { ClipboardRoot as Root, type ClipboardRootProps as RootProps } from "./clipboard-root.jsx"
export {
  ClipboardRootProvider as RootProvider,
  type ClipboardRootProviderProps as RootProviderProps,
} from "./clipboard-root-provider.jsx"
export {
  ClipboardValueText as ValueText,
  type ClipboardValueTextProps as ValueTextProps,
} from "./clipboard-value-text.jsx"
export type ContextProps = Ark.ContextProps
export type TriggerProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.TriggerProps>
export type CopyStatusDetails = Ark.CopyStatusDetails
export type ValueChangeDetails = Ark.ValueChangeDetails

// Ark's own, with no look. The trigger renders as a `Button`.
export const Trigger = /* @__PURE__ */ part(Ark.Trigger)
export const Context: typeof Ark.Context = Ark.Context
