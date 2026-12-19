import { Toggle as Ark } from "#ark/toggle"

export { ToggleIndicator as Indicator, type ToggleIndicatorProps as IndicatorProps } from "./toggle-indicator.jsx"
export { ToggleRoot as Root, type ToggleRootProps as RootProps } from "./toggle-root.jsx"
export {
  ToggleRootProvider as RootProvider,
  type ToggleRootProviderProps as RootProviderProps,
} from "./toggle-root-provider.jsx"
export type ContextProps = Ark.ContextProps

// Ark's own, with no look
export const Context: typeof Ark.Context = Ark.Context
