import type { JSX } from "@solidjs/web"
import { omit, Show, type Element } from "solid-js"
import { Polymorphic, type PolymorphicProps, type ValidComponent } from "../internal/polymorphic.js"
import { tv } from "../internal/variants.js"

export type LinkProps<As extends ValidComponent = "a"> = PolymorphicProps<
  As,
  {
    children: JSX.Element
    /** Opens a new tab and points the arrow out of the site. */
    external?: boolean | undefined
    /** Leave off the arrow inside a sentence or a trail of pages. */
    arrow?: boolean | undefined
    class?: string | undefined
  }
>

/** A text link in the style of the foliag landing page. Use `as` for the app's router link. */
export function Link<As extends ValidComponent = "a">(props: LinkProps<As>): Element {
  const rest = omit(props as LinkProps, "children", "class", "external", "arrow")
  return (
    <Polymorphic
      as="a"
      {...(rest as object)}
      {...(props.external ? { target: "_blank", rel: "noopener" } : {})}
      class={link({ class: props.class })}
    >
      <span class={linkLabel()}>{props.children}</span>
      <Show when={props.arrow !== false}>
        <span aria-hidden="true" class={arrow({ external: !!props.external })}>
          {props.external ? "↗︎" : "→"}
        </span>
      </Show>
    </Polymorphic>
  )
}

const link = tv({
  base: "group/link focus-ring inline-flex max-w-full items-baseline gap-[0.35em] rounded-box text-ink no-underline",
})

export const linkLabel = tv({
  base: [
    "min-w-0 pb-[0.1em] bg-left-bottom bg-no-repeat",
    "bg-[linear-gradient(currentColor,currentColor),linear-gradient(var(--color-strong),var(--color-strong))]",
    "bg-size-[0%_1px,100%_1px] group-hover/link:bg-size-[100%_1px,100%_1px] group-focus-visible/link:bg-size-[100%_1px,100%_1px]",
    "motion-safe:transition-[background-size] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.2,0.7,0.2,1)] forced-colors:underline",
  ],
})

const arrow = tv({
  base: "text-muted group-hover/link:text-ink group-focus-visible/link:text-ink motion-safe:transition motion-safe:duration-300",
  variants: {
    external: {
      true: "motion-safe:group-hover/link:translate-x-[0.12em] motion-safe:group-hover/link:-translate-y-[0.12em] motion-safe:group-focus-visible/link:translate-x-[0.12em] motion-safe:group-focus-visible/link:-translate-y-[0.12em]",
      false:
        "motion-safe:group-hover/link:translate-x-[0.2em] motion-safe:group-focus-visible/link:translate-x-[0.2em]",
    },
  },
})
