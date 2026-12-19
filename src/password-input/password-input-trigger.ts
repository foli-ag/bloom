import { PasswordInput as Ark } from "#ark/password-input"
import { part, type ArkProps, type ValidComponent } from "../internal/polymorphic.js"

export type VisibilityProps<As extends ValidComponent = "button"> = ArkProps<As, Ark.VisibilityTriggerProps>
export const Visibility = /* @__PURE__ */ part(Ark.VisibilityTrigger)
