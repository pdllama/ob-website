import type { ChildrenProp, DataNameProp } from "@/types/props"

/*
 * Info boxes sit in a single column below 1000px and side by side from 1000px up
 * (InfoBoxArea's `min-[1000px]:` grid). InfoBox centers its contents while in the column.
 */

type InfoBoxAreaProps = DataNameProp & ChildrenProp & {
    sticky: boolean //sticks to the top of the screen while scrolling (from 1000px up)
    grid_classes: string //column template from 1000px up, e.g. 'min-[1000px]:grid-cols-[1fr_2fr_1fr]'
}

type InfoBoxProps = ChildrenProp & {
    label: string
    classes: string
}

type BoxLabelProps = {
    children: string
}

export type {InfoBoxAreaProps, InfoBoxProps, BoxLabelProps}
