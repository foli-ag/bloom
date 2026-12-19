import { Carousel as Ark } from "#ark/carousel"
import { omit, type Element } from "solid-js"
import { CarouselPeek } from "./carousel-look.js"
import type { UseCarouselReturn } from "./use-carousel.js"
import { root } from "./carousel-root.jsx"

export type CarouselRootProviderProps = Omit<Ark.RootProviderProps, "class" | "value"> & {
  value: UseCarouselReturn
  /** As on `Root`: the slides next to the current one show at the edges of the row */
  peek?: boolean | undefined
  class?: string | undefined
}

/** A root for a carousel made with bloom's `useCarousel`, whose page the app then reads and sets from outside it */
export function CarouselRootProvider(props: CarouselRootProviderProps): Element {
  return (
    <CarouselPeek value={{ peek: () => props.peek ?? false, padding: () => props.value.padding?.() }}>
      <Ark.RootProvider {...omit(props, "class", "peek")} class={root({ class: props.class })} />
    </CarouselPeek>
  )
}
