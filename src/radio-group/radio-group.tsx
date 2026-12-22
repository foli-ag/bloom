import { RadioGroup as Ark } from "#ark/radio-group"
import type { JSX } from "@solidjs/web"
import { type Accessor, createContext, createUniqueId, omit, useContext, type Element } from "solid-js"
import { tv } from "../internal/variants.js"
import {
  ChoiceDescriptionId,
  choiceDescription,
  choiceMedia,
  choiceRow,
  choiceTile,
  choiceWords,
} from "../internal/choice.js"

type Variant = "row" | "compact" | "card"

// The root's look, read by its items. A context and not a class on the root, so a group inside another one's item
// takes its own look.
const RootVariant = /* @__PURE__ */ createContext<Accessor<Variant>>(() => "row")

export type RootProps = Omit<Ark.RootProps, "class"> & {
  /**
   * How the choices are drawn. `row`, the default: a circle and its words, one row each. `compact`: a short tile with optional leading media. `card`: tiles, for choices
   * that deserve more than a line, with a mark or a picture, a title and a sentence each. Tiles sit side by side in a
   * grid that becomes one column on a phone, unless `orientation="vertical"` stacks them.
   */
  variant?: Variant | undefined
  /** Merged after the component's own classes, and wins over them */
  class?: string | undefined
}

/**
 * One choice among a few, all in view at once: with more than six or so, use a Select. Arrow keys move the choice
 * inside the group, Tab leaves it. Name the group with a `Label`, and put each choice in an `Item`.
 *
 * @example
 * <RadioGroup.Root name="culture" defaultValue="ble">
 *   <RadioGroup.Label>Culture</RadioGroup.Label>
 *   <RadioGroup.Item value="ble">Blé</RadioGroup.Item>
 *   <RadioGroup.Item value="mais">Maïs</RadioGroup.Item>
 * </RadioGroup.Root>
 *
 * <RadioGroup.Root name="irrigation" variant="card">
 *   <RadioGroup.Label>Irrigation</RadioGroup.Label>
 *   <RadioGroup.Item value="goutte">
 *     <RadioGroup.Item.Media><DropMark /></RadioGroup.Item.Media>
 *     <RadioGroup.Item.Text>Goutte à goutte</RadioGroup.Item.Text>
 *     <RadioGroup.Item.Description>Au pied de chaque rang, peu d'eau perdue</RadioGroup.Item.Description>
 *   </RadioGroup.Item>
 * </RadioGroup.Root>
 */
export function Root(props: RootProps): Element {
  const variant = () => props.variant ?? "row"
  return (
    <RootVariant value={variant}>
      <Ark.Root
        {...omit(props, "class", "variant", "orientation")}
        // Tiles go side by side unless the app stacks them
        orientation={props.orientation ?? (variant() === "card" ? "horizontal" : undefined)}
        class={root({ variant: variant(), class: props.class })}
      />
    </RootVariant>
  )
}

export type LabelProps = Omit<Ark.LabelProps, "class" | "children"> & {
  /** What the farmer is choosing. It is the group's accessible name, so there is no default. */
  children: JSX.Element
  class?: string | undefined
}

export function Label(props: LabelProps): Element {
  const variant = useContext(RootVariant)
  return <Ark.Label {...omit(props, "class")} class={label({ variant: variant(), class: props.class })} />
}

export type ItemProps = Omit<Ark.ItemProps, "class" | "children"> & {
  /**
   * The choice's words, which are its accessible name: plain words, or an `Item.Text` with an `Item.Description` under
   * it, and in a tile an `Item.Media` above them. With a description, put the title in `Item.Text`, so the choice is
   * named by its title and described by the sentence, instead of being named by both.
   */
  children: JSX.Element
  class?: string | undefined
}

/**
 * A circle and its words as one row at least 48px tall: tapping anywhere on it chooses it. Stacked, each row is the
 * width of the group. Side by side, each is as wide as its words. In a `card` group it is a tile, the circle in its
 * top corner, and the whole tile is the target.
 */
function ItemRoot(props: ItemProps): Element {
  const rest = omit(props, "class", "children")
  const variant = useContext(RootVariant)
  const descriptionId = createUniqueId()
  return (
    <Ark.Item
      {...rest}
      class={
        variant() !== "row" ? choiceTile({ variant: variant(), class: props.class }) : choiceRow({ class: props.class })
      }
    >
      <Ark.ItemControl class={control({ variant: variant() })} />
      <ChoiceDescriptionId value={descriptionId}>
        <span class={choiceWords({ variant: variant() })}>{props.children}</span>
      </ChoiceDescriptionId>
      <Ark.ItemHiddenInput aria-describedby={descriptionId} />
    </Ark.Item>
  )
}

export type ItemTextProps = Omit<Ark.ItemTextProps, "class" | "children"> & {
  /** The choice's title. It is the radio's accessible name. */
  children: JSX.Element
  class?: string | undefined
}

/** The title of a choice that has a description under it. The radio is named by it alone. */
function ItemText(props: ItemTextProps): Element {
  return <Ark.ItemText {...omit(props, "class")} class={props.class} />
}

export type ItemDescriptionProps = JSX.HTMLAttributes<HTMLSpanElement> & {
  /** A sentence that explains the choice. The radio is described by it, so a screen reader reads it after the name. */
  children: JSX.Element
  class?: string | undefined
}

/** A sentence under the title that explains the choice, muted but at 7:1, and read out after the radio's name */
function ItemDescription(props: ItemDescriptionProps): Element {
  return (
    <span
      {...omit(props, "class")}
      id={useContext(ChoiceDescriptionId)}
      data-scope="radio-group"
      data-part="item-description"
      class={choiceDescription({ class: props.class })}
    />
  )
}

export type ItemMediaProps = JSX.HTMLAttributes<HTMLSpanElement> & {
  /** A drawn mark, an `<svg>` shown at 32px, or an `<img>` cropped to a 48px square */
  children: JSX.Element
  class?: string | undefined
}

/**
 * A mark or a small picture above a tile's title, such as a drawing of a drop for drip irrigation. It is decoration:
 * the title names the choice, so it is hidden from assistive technology.
 */
function ItemMedia(props: ItemMediaProps): Element {
  return (
    <span
      {...omit(props, "class")}
      aria-hidden="true"
      data-scope="radio-group"
      data-part="item-media"
      class={choiceMedia({ class: props.class })}
    />
  )
}

export const Item = /* @__PURE__ */ Object.assign(ItemRoot, {
  Text: ItemText,
  Description: ItemDescription,
  Media: ItemMedia,
})

// Tiles fill columns at least 15rem wide, so a phone shows one and a wide page as many as fit
const root = tv({
  variants: {
    variant: {
      row: "flex data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-6 data-[orientation=vertical]:flex-col",
      compact: "grid gap-2",
      card: "grid gap-3 data-[orientation=horizontal]:grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]",
    },
  },
})

// Beside a horizontal row it is as tall as an option, so its words line up with theirs
const label = tv({
  base: "col-span-full mb-1 block text-base font-semibold tracking-body text-ink data-disabled:text-disabled-ink",
  variants: {
    variant: {
      row: "data-[orientation=horizontal]:mb-0 data-[orientation=horizontal]:flex data-[orientation=horizontal]:min-h-12 data-[orientation=horizontal]:items-center",
      compact: "",
      card: "",
    },
  },
})

// The dot is the control's own pseudo-element, so the ring stays still while the dot springs in. It grows from the
// middle on the pop spring, and goes quicker, shrinking and fading on the exit clock with nothing past its end. Under
// reduced motion `--radio-dot-scale` is 1, so it only fades. Under the pointer an empty circle darkens its edge and a
// chosen one lightens, as a primary button does. A disabled circle is grey whatever its state, which its dot still
// shows. In a tile the ring is the tile's, and the circle sits in its top corner at the end.
const control = tv({
  base: [
    "grid size-7 shrink-0 place-items-center rounded-full border-2 border-strong bg-raised",
    "motion-touch [scale:var(--choice-press,1)] group-hover/row:border-ink",
    "after:size-3 after:rounded-full after:bg-on-primary after:opacity-0 after:scale-(--radio-dot-scale)",
    "after:[transition:scale_var(--duration-exit)_var(--ease-smooth),opacity_var(--duration-exit)_var(--ease-smooth)]",
    "not-data-disabled:data-[state=checked]:border-primary-edge not-data-disabled:data-[state=checked]:bg-primary",
    "data-[state=checked]:after:scale-100 data-[state=checked]:after:opacity-100",
    "data-[state=checked]:after:[transition:scale_var(--duration-pop)_var(--ease-pop),opacity_var(--duration-exit)_var(--ease-smooth)]",
    "group-hover/row:not-data-disabled:not-data-readonly:data-[state=checked]:bg-primary-hover",
    "group-active/row:not-data-disabled:not-data-readonly:data-[state=unchecked]:bg-neutral-soft group-active/row:not-data-disabled:not-data-readonly:data-[state=checked]:bg-primary-pressed",
    "data-invalid:border-danger-text data-invalid:shadow-[inset_0_0_0_1px_var(--color-danger-text)]",
    "data-disabled:border-disabled data-disabled:bg-disabled data-disabled:after:bg-disabled-ink",
  ],
  variants: {
    variant: {
      row: ["focus-ring data-invalid:[--color-focus:var(--color-danger-text)]"],
      card: "col-start-2 row-start-1",
      compact: "col-start-2 row-start-1 self-center",
    },
  },
})
