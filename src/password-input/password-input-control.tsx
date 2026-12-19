import { PasswordInput as Ark } from "#ark/password-input"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type PasswordInputControlProps = Omit<Ark.ControlProps, "class"> & {
  class?: string | undefined
}

/** A row holding the field and, after it, the button that shows the password */
export function PasswordInputControl(props: PasswordInputControlProps): Element {
  return <Ark.Control {...omit(props, "class")} class={control({ class: props.class })} />
}

const control = tv({
  base: "flex min-w-0 items-stretch gap-2 max-[360px]:[&>button]:min-w-12 max-[360px]:[&>button]:px-3",
})
