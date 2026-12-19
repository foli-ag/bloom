import { Splitter as Ark } from "#ark/splitter"
import { SplitterResizeTrigger } from "./splitter-resize-trigger.jsx"
import { SplitterResizeTriggerIndicator } from "./splitter-resize-trigger-indicator.jsx"

export { SplitterPanel as Panel, type SplitterPanelProps as PanelProps } from "./splitter-panel.jsx"
export type { SplitterResizeTriggerProps as ResizeTriggerProps } from "./splitter-resize-trigger.jsx"
export type { SplitterResizeTriggerIndicatorProps as ResizeTriggerIndicatorProps } from "./splitter-resize-trigger-indicator.jsx"
export { SplitterRoot as Root, type SplitterRootProps as RootProps } from "./splitter-root.jsx"
export {
  SplitterRootProvider as RootProvider,
  type SplitterRootProviderProps as RootProviderProps,
} from "./splitter-root-provider.jsx"
export type ContextProps = Ark.ContextProps
export type ExpandCollapseDetails = Ark.ExpandCollapseDetails
export type PanelData = Ark.PanelData
export type PanelSize = import("@zag-js/splitter").PanelSize
export type ResizeDetails = Ark.ResizeDetails
export type ResizeEndDetails = Ark.ResizeEndDetails
export type ResizeTriggerId = import("@zag-js/splitter").ResizeTriggerId

export const ResizeTrigger = /* @__PURE__ */ Object.assign(SplitterResizeTrigger, {
  Indicator: SplitterResizeTriggerIndicator,
})

// Ark's own, with no look
export const Context: typeof Ark.Context = Ark.Context
