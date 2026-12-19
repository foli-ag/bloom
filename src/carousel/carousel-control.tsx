import { Carousel as Ark } from "#ark/carousel"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type CarouselControlProps = Omit<Ark.ControlProps, "class"> & {
  class?: string | undefined
}

/** The row under the slides: the triggers at its ends and the indicators between them */
export function CarouselControl(props: CarouselControlProps): Element {
  return <Ark.Control {...omit(props, "class")} class={control({ class: props.class })} />
}

const control = tv({
  base: "flex items-center justify-between gap-2 max-[380px]:[&>button]:px-2 max-[380px]:[&>button]:min-w-12",
})
