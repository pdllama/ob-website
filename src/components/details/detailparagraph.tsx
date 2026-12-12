import type { ReactNode } from "react"
import "./details.css"

/** A paragraph of project details. Wrap key phrases in <Highlight> to bold them. */
export default function DetailParagraph({children, classes=''}:{children: ReactNode, classes?: string}) {
    return (
        <p className={`detail-paragraph body2 text-start max-w-[920px] ${classes}`}>
            {children}
        </p>
    )
}

/** Bold, full-white emphasis inside a DetailParagraph (the bold phrases from the source document). */
export function Highlight({children}:{children: ReactNode}) {
    return <strong>{children}</strong>
}
