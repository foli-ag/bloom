import { Carousel as Ark } from "#ark/carousel"

export { CarouselControl as Control, type CarouselControlProps as ControlProps } from "./carousel-control.jsx"
export { CarouselGroup as Group, type CarouselGroupProps as GroupProps } from "./carousel-group.jsx"
export { CarouselIndicator as Indicator, type CarouselIndicatorProps as IndicatorProps } from "./carousel-indicator.jsx"
export {
  CarouselIndicatorGroup as IndicatorGroup,
  type CarouselIndicatorGroupProps as IndicatorGroupProps,
} from "./carousel-indicator-group.jsx"
export { CarouselItem as Item, type CarouselItemProps as ItemProps } from "./carousel-item.jsx"
export {
  CarouselProgressText as ProgressText,
  type CarouselProgressTextProps as ProgressTextProps,
} from "./carousel-progress-text.jsx"
export { CarouselRoot as Root, type CarouselRootProps as RootProps } from "./carousel-root.jsx"
export {
  CarouselRootProvider as RootProvider,
  type CarouselRootProviderProps as RootProviderProps,
} from "./carousel-root-provider.jsx"
export type { CarouselTranslations as Translations } from "./use-carousel.js"
export type AutoplayIndicatorProps = Ark.AutoplayIndicatorProps
export type ContextProps = Ark.ContextProps
export type { AutoplayStatusDetails } from "./use-carousel.js"
export type DragStatusDetails = Ark.DragStatusDetails
export type PageChangeDetails = Ark.PageChangeDetails
export type ProgressTextDetails = import("@zag-js/carousel").ProgressTextDetails

// Ark's own, with no look. The triggers render as a `Button` with words, and the autoplay indicator swaps them.
export * as Trigger from "./carousel-trigger.js"
export const AutoplayIndicator: typeof Ark.AutoplayIndicator = Ark.AutoplayIndicator
export const Context: typeof Ark.Context = Ark.Context
