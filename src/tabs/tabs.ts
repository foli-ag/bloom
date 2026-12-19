import { Tabs as Ark } from "#ark/tabs"

export { TabsContent as Content, type TabsContentProps as ContentProps } from "./tabs-content.jsx"
export { TabsIndicator as Indicator, type TabsIndicatorProps as IndicatorProps } from "./tabs-indicator.jsx"
export { TabsList as List, type TabsListProps as ListProps } from "./tabs-list.jsx"
export { TabsRoot as Root, type TabsRootProps as RootProps } from "./tabs-root.jsx"
export {
  TabsRootProvider as RootProvider,
  type TabsRootProviderProps as RootProviderProps,
} from "./tabs-root-provider.jsx"
export { TabsTrigger as Trigger, type TabsTriggerProps as TriggerProps } from "./tabs-trigger.jsx"
export type ContextProps = Ark.ContextProps
export type FocusChangeDetails = Ark.FocusChangeDetails
export type NavigateDetails = import("@zag-js/tabs").NavigateDetails
export type TriggerState = Ark.TriggerState
export type ValueChangeDetails = Ark.ValueChangeDetails

// Ark's own, with no look
export const Context: typeof Ark.Context = Ark.Context
