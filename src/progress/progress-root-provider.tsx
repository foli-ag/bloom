import type { UseProgressReturn } from "./use-progress.js"
import { Progress as Ark } from "#ark/progress"
import { omit, type Element } from "solid-js"
import { ProgressLookContext, type ProgressTone } from "./progress-look.js"
import { lookOf, root } from "./progress-root.jsx"

export type ProgressRootProviderProps = Omit<Ark.RootProviderProps, "class" | "value"> & {
  value: UseProgressReturn
  /** As on `Root`: what the fill says about how things are going, which the label and the value say in words too */
  tone?: ProgressTone | undefined
  /** As on `Root`: one segment per step from `min` to `max` */
  segmented?: boolean | undefined
  class?: string | undefined
}

/**
 * A root for a progress made with bloom's `useProgress`, whose value the app then reads and sets from outside it. It
 * looks like `Root`.
 */
export function ProgressRootProvider(props: ProgressRootProviderProps): Element {
  return (
    <ProgressLookContext value={lookOf(props)}>
      <Ark.RootProvider
        {...omit(props, "class", "tone", "segmented")}
        class={root({ tone: props.tone, class: props.class })}
      />
    </ProgressLookContext>
  )
}
