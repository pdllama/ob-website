import type { ReactNode } from "react"
import "./details.css"

type DetailSectionProps = {
    title: string
    id?: string         // anchor for SectionProgress
    index?: number      // shown as "01", "02"... before the title
    children: ReactNode
}

/** One titled block of a project's details: heading row, then its paragraphs/cards. */
export default function DetailSection({title, id, index, children}:DetailSectionProps) {
    return (
        <section id={id} className="flex flex-col gap-[20px] w-full" data-name={`${title} Section`}>
            <div className="flex flex-col gap-[10px] w-full">
                {/* the index sits inside the heading (not a flex row): headings get flex-shrink: 0 site-wide, so a flex row couldn't wrap long titles */}
                <h3 className="text-tertiary text-start text-[24px] xs:text-[30px] xl:text-[34px]">
                    {index !== undefined && (
                        <span className="detail-index text-[16px] xs:text-[18px] mr-[14px] align-middle" aria-hidden="true">
                            {String(index).padStart(2, '0')}
                        </span>
                    )}
                    {title}
                </h3>
                <div className="detail-heading-rule w-full max-w-[920px]" aria-hidden="true"/>
            </div>
            {children}
        </section>
    )
}

/** Stack of DetailSections with consistent spacing. */
export function DetailSections({children}:{children: ReactNode}) {
    return <div className="flex flex-col gap-[56px] w-full">{children}</div>
}
