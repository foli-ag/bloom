import { merge } from "solid-js"
import { Pagination as Ark, usePaginationContext } from "#ark/pagination"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"

// Native buttons must become disabled at the boundary, so keepFocus can
// transfer focus to the current page. Leave Ark's link semantics intact.
function trigger<P extends object>(
  Part: (props: P) => import("solid-js").Element,
  direction: "previousPage" | "nextPage",
) {
  const Trigger = part(Part)
  return function PaginationTrigger<As extends ValidComponent = "button">(props: ArkProps<As, P>) {
    const api = usePaginationContext()
    return Trigger<As>(
      merge(props, {
        get disabled() {
          return (
            api().type === "button" &&
            (api()[direction] === null || api().getRootProps()["data-disabled"] !== undefined)
          )
        },
      }) as ArkProps<As, P>,
    )
  }
}

export type FirstProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.FirstTriggerProps>
export const First = /* @__PURE__ */ trigger(Ark.FirstTrigger, "previousPage")

export type PrevProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.PrevTriggerProps>
export const Prev = /* @__PURE__ */ trigger(Ark.PrevTrigger, "previousPage")

export type NextProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.NextTriggerProps>
export const Next = /* @__PURE__ */ trigger(Ark.NextTrigger, "nextPage")

export type LastProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.LastTriggerProps>
export const Last = /* @__PURE__ */ trigger(Ark.LastTrigger, "nextPage")
