import { Carousel as Ark, useCarouselContext } from "#ark/carousel"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type CarouselProgressTextProps = Omit<Ark.ProgressTextProps, "class" | "children"> & {
  class?: string | undefined
}

/** Where the farmer is, in the words of `translations.progressText`, its digits of even width */
export function CarouselProgressText(props: CarouselProgressTextProps): Element {
  const api = useCarouselContext()
  return (
    <Ark.ProgressText {...omit(props, "class")} class={progressText({ class: props.class })}>
      {api().getProgressText()}
    </Ark.ProgressText>
  )
}

const progressText = tv({ base: "text-base font-semibold tracking-body text-ink tabular-nums whitespace-nowrap" })
