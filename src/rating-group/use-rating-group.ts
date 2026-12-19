import {
  type RatingGroup,
  useRatingGroup as useArkRatingGroup,
  type UseRatingGroupProps as ArkProps,
  type UseRatingGroupReturn,
} from "#ark/rating-group"

export interface RatingGroupTranslations {
  /**
   * What a screen reader calls each item, ``(index) => `${index} sur 5` ``. A star has no words, so this is its name.
   * There is no default: zag's says "3 stars" in English.
   */
  ratingValueText: (index: number) => string
}

export type UseRatingGroupProps = Omit<ArkProps, "translations"> & {
  translations: RatingGroupTranslations
  allowHalf?: boolean | undefined
}

/** Ark's `useRatingGroup`, for a `RatingGroup.RootProvider`, with the names of the items required */
export function useRatingGroup(props: UseRatingGroupProps | (() => UseRatingGroupProps)): UseRatingGroupReturn {
  return useArkRatingGroup(() => {
    const own = typeof props === "function" ? props() : props
    return { ...own, step: own.step ?? (own.allowHalf ? 0.5 : 1) }
  })
}

export type { RatingGroup }
