export { NumberInputControl as Control, type NumberInputControlProps as ControlProps } from "./number-input-control.jsx"
export { NumberInputInput as Input, type NumberInputInputProps as InputProps } from "./number-input-input.jsx"
export { NumberInputLabel as Label, type NumberInputLabelProps as LabelProps } from "./number-input-label.jsx"
export { NumberInputRoot as Root, type NumberInputRootProps as RootProps } from "./number-input-root.jsx"
export {
  NumberInputRootProvider as RootProvider,
  type NumberInputRootProviderProps as RootProviderProps,
} from "./number-input-root-provider.jsx"
export {
  Context,
  type ContextProps,
  type FocusChangeDetails,
  type ValueChangeDetails,
  type ValueInvalidDetails,
} from "./use-number-input.js"

// In a `field` control the buttons are Ark's own, with no look, rendered as a `Button`. In a stepper they are its own.
export * as Trigger from "./number-input-trigger.js"
