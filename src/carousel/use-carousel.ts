import {
  useCarousel as useArkCarousel,
  type UseCarouselProps as ArkProps,
  type UseCarouselReturn as ArkReturn,
} from "#ark/carousel"

/** The words a carousel announces that no part of it shows. There are no defaults: zag's are English. */
export interface CarouselTranslations {
  /** An indicator's name, such as ``(index) => `Photo ${index + 1}` `` */
  indicator: (index: number) => string
  /** A slide's name, such as ``(index, count) => `${index + 1} sur ${count}` `` */
  item: (index: number, count: number) => string
  /** What `ProgressText` shows, such as ``({ page, totalPages }) => `${page} sur ${totalPages}` `` */
  progressText: (details: import("@zag-js/carousel").ProgressTextDetails) => string
}

/** The app's words, and zag's English names for the triggers emptied, so each trigger is named by its own words */
export function translationsFrom(own: CarouselTranslations) {
  return {
    indicator: own.indicator,
    item: own.item,
    progressText: own.progressText,
    nextTrigger: "",
    previousTrigger: "",
    autoplayStart: "",
    autoplayStop: "",
  }
}

export interface AutoplayStatusDetails {
  type: "autoplay.start" | "autoplay" | "autoplay.stop"
  page: number
  isPlaying: boolean
}

export type CarouselOptions = {
  translations: CarouselTranslations
  autoplay?: ArkProps["autoPlay"]
  padding?: string | undefined
  onAutoplayStatusChange?: ((details: AutoplayStatusDetails) => void) | undefined
} & ({ slideCount: number; count?: number } | { count: number; slideCount?: number })

export type UseCarouselProps = Omit<ArkProps, "translations" | "count"> & CarouselOptions
export type UseCarouselReturn = ArkReturn & { padding?: () => string | undefined }

// Zag reports start/stop separately from the page changes caused by autoplay.
export function carouselOptions() {
  let page: number | undefined
  return (
    props: CarouselOptions & Pick<ArkProps, "autoPlay" | "page" | "defaultPage" | "onPlayingChange" | "onPageChange">,
  ) =>
    ({
      count: props.count ?? props.slideCount!,
      autoPlay: props.autoPlay ?? props.autoplay,
      translations: translationsFrom(props.translations),
      onPlayingChange(details) {
        props.onPlayingChange?.(details)
        props.onAutoplayStatusChange?.({
          type: details.playing ? "autoplay.start" : "autoplay.stop",
          isPlaying: details.playing,
          page: props.page ?? page ?? props.defaultPage ?? 0,
        })
      },
      onPageChange(details) {
        page = details.page
        props.onPageChange?.(details)
        if (details.reason === "autoplay")
          props.onAutoplayStatusChange?.({ type: "autoplay", page: details.page, isPlaying: true })
      },
    }) satisfies ArkProps
}

/** Ark's `useCarousel`, for a `Carousel.RootProvider`, set up as `Carousel.Root` sets it */
export function useCarousel(props: UseCarouselProps | (() => UseCarouselProps)): UseCarouselReturn {
  const options = carouselOptions()
  const current = () => (typeof props === "function" ? props() : props)
  return Object.assign(
    useArkCarousel(() => {
      const own = current()
      return { ...own, ...options(own) }
    }),
    { padding: () => current().padding },
  )
}
