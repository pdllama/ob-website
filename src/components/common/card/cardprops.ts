import type { appcolor } from "@/types/colors"
import type { ChildrenProp, DataNameProp } from "@/types/props"
import type { ReactNode } from "react"
import type { ButtonWrapperProps } from "../button/buttonprops"

type CardProps = DataNameProp & ChildrenProp &{
    sizing: string
    classes: string
    inner_classes: string //added to the card's content container, e.g. to lay it out as a row
    list_item: boolean //WrappedCard renders an <li> when true (default), a <div> otherwise
    button_wrap: boolean
    button_wrap_props: Partial<ButtonWrapperProps>
}

type CardImageProps = DataNameProp & {
    src: string
    alt: string
    classes: string
    wrapper_classes: string //on the outer clipping wrapper, which is what sits in the card's layout (use it for width)
}

type CardBodyProps = DataNameProp & ChildrenProp & {
    footer: ReactNode
    bg_color: appcolor
    color: appcolor
    inner_body_data_name: string
    classes: string
}

type CardLinkProps = DataNameProp & {
    color: appcolor
    hover_color: appcolor
    label: string
}

type CardTitleProps = ChildrenProp & {
    color: appcolor
    length: number
    classes: string
}

type CardDescriptionProps = ChildrenProp & {
    classes: string
    color: appcolor
    raw_style: object
}

export type {CardProps, CardImageProps, CardBodyProps, CardLinkProps, CardTitleProps, CardDescriptionProps}