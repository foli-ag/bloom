import { usePopover as useArkPopover, type UsePopoverProps as ArkProps, type UsePopoverReturn } from "#ark/popover"
import { dismissal, type CloseOptions } from "../internal/dismissal.js"

export type UsePopoverProps = ArkProps & CloseOptions

/** Zag names the close trigger "close" in English. Empty, its name comes from the button's own words. */
export const translations = { closeTriggerLabel: "" }

/** Ark's `usePopover`, for a `Popover.RootProvider`, with zag's English label emptied as `Popover.Root` does */
export function usePopover(props: UsePopoverProps | (() => UsePopoverProps) = {}): UsePopoverReturn {
  return useArkPopover(() => {
    const own = typeof props === "function" ? props() : props
    return { ...own, translations, dismissable: dismissal(own) }
  })
}
