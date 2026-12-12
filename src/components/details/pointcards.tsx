import type { ReactNode } from "react"
import DetailParagraph from "./detailparagraph"
import "./details.css"

export type Point = {
    title: string
    body: ReactNode
}

/** Titled points as a row of small cards (wraps to a column on narrow screens) instead of a numbered list. */
export default function PointCards({points, numbered=true}:{points: Point[], numbered?: boolean}) {
    return (
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[16px] w-full" data-name="Point Cards">
            {points.map((p, i) => (
                <li key={p.title} className="point-card rounded-[12px] p-[20px] xs:p-[24px] flex flex-col gap-[12px] text-start">
                    <h4 className="point-card-title text-white text-[18px] xs:text-[20px]">
                        {numbered && <span className="detail-index text-[14px] mr-[10px]" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
                        {p.title}
                    </h4>
                    <DetailParagraph>{p.body}</DetailParagraph>
                </li>
            ))}
        </ul>
    )
}
