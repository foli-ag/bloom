import { tv } from "../internal/variants.js"

/** The mark of an appearing button fades in as the button grows, on `motion-press`'s pop spring */
export const editableTriggerMark =
  "size-6 shrink-0 transition-opacity duration-(--duration-smooth) ease-smooth group-data-settled/area:starting:opacity-0"

/**
 * Independent buttons beside the field. Once the area has settled the pencil turns into a tick and a cross.
 */
export const editableTrigger = tv({
  base: [
    "relative flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-control border-2",
    "pressable motion-press focus-ring font-semibold",
    "disabled:cursor-not-allowed disabled:border-disabled disabled:bg-transparent disabled:text-disabled-ink",
    "group-data-settled/area:starting:scale-(--pop-in-scale) group-data-settled/area:scale-100",
  ],
  variants: {
    tone: {
      edit: "border-transparent bg-primary-soft px-3 text-primary-text hover:border-primary-edge pressing:border-primary-edge pressing:bg-primary-soft-pressed pressing:text-ink",
      submit:
        "border-primary-edge bg-primary @min-[26rem]:px-3 text-on-primary hover:bg-primary-hover pressing:bg-primary-pressed",
      cancel: "border-strong bg-raised text-ink hover:bg-neutral-soft pressing:bg-neutral-pressed",
    },
  },
})
