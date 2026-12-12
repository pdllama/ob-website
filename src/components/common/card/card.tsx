import ButtonWrapper from "../button/buttonwrapper";
import type { CardProps } from "./cardprops";




export default function Card({data_name='Card', sizing='size-full', classes='', inner_classes='', children, button_wrap=false, button_wrap_props={}}:Partial<CardProps>) {

    if (button_wrap) {
        return (
            <article className={`relative rounded-[16px] ${sizing} ${classes}`} data-name={data_name}>
                <div className={`content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full ${inner_classes}`}>
                    <ButtonWrapper
                        {...button_wrap_props}
                    >
                        {children}
                    </ButtonWrapper>
                </div>
                <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.02),0px_6px_12px_0px_rgba(0,0,0,0.03)]" />
            </article>
        )
    }

    return (
        <article className={`relative rounded-[16px] ${sizing} ${classes}`} data-name={data_name}>
            <div className={`content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full ${inner_classes}`}>
                {children}
            </div>
            <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.02),0px_6px_12px_0px_rgba(0,0,0,0.03)]" />
        </article>
    )
}

export function WrappedCard({data_name, sizing, classes, inner_classes, list_item=true, children, button_wrap=false, button_wrap_props={}}:Partial<CardProps>) {

    // cards in a CardArea are list items; a standalone card (e.g. a featured one) is a plain div
    const Wrapper = list_item ? 'li' : 'div'
    const card = <Card data_name={data_name} sizing={sizing} classes={classes} inner_classes={inner_classes}>{children}</Card>

    return (
        <Wrapper className="relative self-stretch shrink-0 w-full">
            {button_wrap ? <ButtonWrapper {...button_wrap_props}>{card}</ButtonWrapper> : card}
        </Wrapper>
    )
}
