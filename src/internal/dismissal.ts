import { isDismissedFromInside, type Dismissable } from "@zag-js/dom-query/dismissable"

export interface CloseOptions {
  closeOnEscape?: boolean | undefined
  closeOnInteractOutside?: boolean | undefined
}

// Newer Zag machines share one policy across all dismissal reasons. An explicit
// policy wins; otherwise keep the two independent switches used by Bloom.
export function dismissal(
  props: CloseOptions & { dismissable?: Dismissable | undefined },
  outside = true,
): Dismissable {
  if (props.dismissable !== undefined) return props.dismissable
  const escape = props.closeOnEscape ?? true
  const interact = props.closeOnInteractOutside ?? outside
  if (escape && interact) return true
  return (details) => {
    if (details.reason === "escape-key") return escape
    return interact || isDismissedFromInside(details)
  }
}
