import { Splitter as Ark } from "#ark/splitter"
import { createSignal, omit, onSettled, untrack, type Element } from "solid-js"
import { forwardRef } from "../internal/pointer.js"
import { tv } from "../internal/variants.js"

export type SplitterRootProps = Omit<Ark.RootProps, "class"> & {
  /** Stack below this many available CSS pixels. Explicit orientation always wins. */
  stackBelow?: number | undefined
  /** Merged after the component's own classes, and wins over them */
  class?: string | undefined
}

/**
 * Panels side by side, or stacked with `orientation="vertical"`, that share the room between them. A `ResizeTrigger`
 * between two panels moves the split by dragging or with the arrow keys, Home and End. It fills its container, so give
 * that a size.
 *
 * Set `stackBelow={480}` to put a map above its list when the container is narrow. Give both panels enough height.
 *
 * @example
 * <Splitter.Root panels={[{ id: "carte", minSize: 30 }, { id: "liste", minSize: 20 }]} defaultSize={[60, 40]}>
 *   <Splitter.Panel id="carte">…</Splitter.Panel>
 *   <Splitter.ResizeTrigger id="carte:liste" aria-label="Largeur de la carte">
 *     <Splitter.ResizeTrigger.Indicator />
 *   </Splitter.ResizeTrigger>
 *   <Splitter.Panel id="liste">…</Splitter.Panel>
 * </Splitter.Root>
 */
export function SplitterRoot(props: SplitterRootProps): Element {
  let element: HTMLElement | undefined
  const [width, setWidth] = createSignal<number>()
  onSettled(() => {
    if (!element || !props.stackBelow || props.orientation) return
    const box = element
    const measure = () => setWidth(box.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    return () => observer.disconnect()
  })
  return (
    <Ark.Root
      {...omit(props, "class", "stackBelow", "ref", "orientation")}
      ref={(node: HTMLElement) => {
        element = node
        forwardRef(
          untrack(() => props.ref),
          node,
        )
      }}
      orientation={props.orientation ?? ((width() ?? Infinity) < (props.stackBelow ?? 0) ? "vertical" : "horizontal")}
      class={root({ class: props.class })}
    />
  )
}

export const root = tv({ base: "text-ink" })
