import { createUniqueId } from "solid-js"
import { dismissal, type CloseOptions } from "../internal/dismissal.js"
import { useDrawer, type UseDrawerProps, type UseDrawerReturn } from "#ark/drawer"

/** What a dialog takes of a drawer's props: all but those of the swipe, which a dialog only does down, to close */
export type UseDialogProps = CloseOptions & Omit<UseDrawerProps, SwipeProp>

export type UseDialogReturn = UseDrawerReturn

export type SwipeProp =
  | "snapPoints"
  | "snapPoint"
  | "defaultSnapPoint"
  | "onSnapPointChange"
  | "snapToSequentialPoints"
  | "swipeDirection"
  | "swipeVelocityThreshold"
  | "closeThreshold"
  | "preventDragOnScroll"
  | "stack"

/**
 * Runs a dialog made to be read and set from outside it, for a `RootProvider`. It is zag's drawer, which does all a
 * dialog does, Escape, the trapped focus, the page that neither scrolls nor reads out, and also follows a thumb that
 * swipes it down on a phone.
 */
export function useDialog(props: UseDialogProps | (() => UseDialogProps) = {}): UseDialogReturn {
  const id = createUniqueId()
  return useDrawer(() => {
    const own = typeof props === "function" ? props() : props
    return { ...own, id: own.id ?? id, swipeDirection: "down", dismissable: dialogDismissable(own, own.id ?? id) }
  })
}

/**
 * As zag's dialog does, a press on the dim leaves an alert dialog open, so a stray tap cannot answer it, and one that
 * is not modal too, as the page around it is in use. Zag's drawer closes on it whatever the role.
 */
export function dialogDismissable(
  props: CloseOptions & Pick<UseDialogProps, "dismissable" | "modal" | "role" | "ids">,
  id: string,
): UseDialogProps["dismissable"] {
  const policy = dismissal(props, props.modal !== false && props.role !== "alertdialog")
  const contentId = props.ids?.content ?? id + ":content"
  return (details) => {
    const allowed = typeof policy === "function" ? policy(details) : policy
    if (!allowed && details.reason === "interact-outside") {
      const content = document.getElementById(contentId)
      const positioner = content?.closest<HTMLElement>("[data-drawer-positioner]")
      if (positioner && !positioner.hasAttribute("data-swell")) {
        const settle = (end: Event) => {
          if (end.target !== positioner) return
          positioner.removeAttribute("data-swell")
          positioner.removeEventListener("animationend", settle)
          positioner.removeEventListener("animationcancel", settle)
        }
        positioner.addEventListener("animationend", settle)
        positioner.addEventListener("animationcancel", settle)
        positioner.setAttribute("data-swell", "")
      }
    }
    return allowed
  }
}
