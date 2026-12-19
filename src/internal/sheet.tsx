import type { PolymorphicProps, ValidComponent } from "../internal/polymorphic.js"
import { dynamic, type JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"

export type SheetCloseProps<As extends ValidComponent = "button"> = PolymorphicProps<
  As,
  {
    /** Its words, such as "Fermer" */
    children: JSX.Element
  }
>

/**
 * The button at the foot of a bottom sheet that closes it without choosing anything. A sheet always has one, because
 * a tap on the dim above it is not obvious to everyone. From 640px the panel is a dropdown and it is not shown.
 *
 * It sits outside the list, whose role allows only options or items inside it. Like a trigger it is a bare button
 * that takes its look from what it renders as, usually a `Button`. A tap anywhere on the foot around it closes the
 * sheet too, and a handler the app puts on the button still runs, as the click is caught on its way up.
 */
export function SheetClose<As extends ValidComponent = "button">(props: {
  button: SheetCloseProps<As>
  onClose: () => void
}): Element {
  const Rendered = dynamic(() => props.button.as ?? "button")
  // A view of the caller's props, made once. Spread straight from `omit(…)`, the compiler would wrap it in a memo, and
  // the button inside, reading whether its own `as` is fixed, would read that memo outside any tracking scope.
  const button = omit(props.button, "as")
  return (
    <div data-sheet-close class="shrink-0 border-t-2 border-border p-3 sm:hidden" onClick={() => props.onClose()}>
      <Rendered {...button} />
    </div>
  )
}

// The close button sits outside the list. Let its own click close the sheet and restore focus.
export function keepOpenForSheetClose(
  own: import("#ark/select").SelectDismissable = true,
): import("#ark/select").SelectDismissable {
  return (details) => {
    if (
      details.target instanceof globalThis.Element &&
      details.target.closest("[data-sheet-close]") &&
      details.reason !== "escape-key"
    )
      return false
    return typeof own === "function" ? own(details) : own
  }
}
