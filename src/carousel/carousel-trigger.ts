import { Carousel as Ark } from "#ark/carousel"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"

export type NextProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.NextTriggerProps>
export const Next = /* @__PURE__ */ part(Ark.NextTrigger)

export type PrevProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.PrevTriggerProps>
export const Prev = /* @__PURE__ */ part(Ark.PrevTrigger)

export type AutoplayProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.AutoplayTriggerProps>
export const Autoplay = /* @__PURE__ */ part(Ark.AutoplayTrigger)
