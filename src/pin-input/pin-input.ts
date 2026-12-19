import { PinInput as Ark } from "#ark/pin-input"

export { PinInputControl as Control, type PinInputControlProps as ControlProps } from "./pin-input-control.jsx"
export { PinInputInput as Input, type PinInputInputProps as InputProps } from "./pin-input-input.jsx"
export { PinInputLabel as Label, type PinInputLabelProps as LabelProps } from "./pin-input-label.jsx"
export { PinInputRoot as Root, type PinInputRootProps as RootProps } from "./pin-input-root.jsx"
export {
  PinInputRootProvider as RootProvider,
  type PinInputRootProviderProps as RootProviderProps,
} from "./pin-input-root-provider.jsx"
export type ContextProps = Ark.ContextProps
export type HiddenInputProps = Ark.HiddenInputProps
export type ValueChangeDetails = Ark.ValueChangeDetails
export type ValueInvalidDetails = Ark.ValueInvalidDetails

// Ark's own, with no look
export const HiddenInput: typeof Ark.HiddenInput = Ark.HiddenInput
export const Context: typeof Ark.Context = Ark.Context
