import { useEffect, useRef, useState } from "react"
import "./details.css"

export type ProgressSection = {
    id: string      // the DetailSection's id
    label: string   // short name shown in the bar
}

type SectionProgressProps = {
    sections: ProgressSection[]
    label?: string  // accessible name of the nav
}

// The project page's overview band (InfoBoxArea, `.info-box-area`) is sticky at the top from 1000px up,
// so this bar sticks just below it. Below 1000px the band scrolls away and this bar sticks to the very top.
function band_height() {
    const band = document.querySelector<HTMLElement>('.info-box-area')
    return band && getComputedStyle(band).position === 'sticky' ? band.offsetHeight : 0
}

/**
 * Sticky bar listing a page's sections. Each label has its own segment that fills as you read through
 * that section; the section you're in is highlighted. Clicking a label scrolls to that section.
 */
export default function SectionProgress({sections, label='Sections'}:SectionProgressProps) {
    const nav_ref = useRef<HTMLElement>(null)
    const list_ref = useRef<HTMLOListElement>(null)
    const [top, set_top] = useState(0)
    const [active, set_active] = useState(0)
    const [fills, set_fills] = useState<number[]>(() => sections.map(() => 0))

    useEffect(() => {
        let frame = 0

        const measure = () => {
            frame = 0
            const sticky_top = band_height()
            set_top(sticky_top)

            // a section counts as "current" once its top passes a line a quarter of the way down the visible area
            const covered = sticky_top + (nav_ref.current?.offsetHeight ?? 0)
            const line = covered + (window.innerHeight - covered) * 0.25
            const at_bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
            const els = sections.map((s) => document.getElementById(s.id))

            let current = 0
            const next_fills = els.map((el, i) => {
                if (!el) return 0
                const start = el.getBoundingClientRect().top
                const next = els[i + 1]
                const end = next ? next.getBoundingClientRect().top : el.getBoundingClientRect().bottom
                if (start <= line) current = i
                return Math.min(1, Math.max(0, (line - start) / Math.max(1, end - start)))
            })

            if (at_bottom) {
                current = sections.length - 1
                next_fills.fill(1)
            }

            set_active(current)
            set_fills(next_fills)
        }

        const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }

        schedule()
        window.addEventListener('scroll', schedule, {passive: true})
        window.addEventListener('resize', schedule)
        const band = document.querySelector('.info-box-area')
        const observer = new ResizeObserver(schedule)
        if (band) observer.observe(band)

        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('scroll', schedule)
            window.removeEventListener('resize', schedule)
            observer.disconnect()
        }
    }, [sections])

    // on narrow screens the labels scroll sideways: keep the current one in view (without scrolling the page)
    useEffect(() => {
        const list = list_ref.current
        const item = list?.children[active] as HTMLElement | undefined
        if (!list || !item) return
        const target = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2
        list.scrollTo({left: target, behavior: 'smooth'})
    }, [active])

    const go_to = (id: string) => {
        const el = document.getElementById(id)
        if (!el) return
        const offset = band_height() + (nav_ref.current?.offsetHeight ?? 0) + 16
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: reduce ? 'auto' : 'smooth'})
    }

    return (
        <nav
            ref={nav_ref}
            aria-label={label}
            className="section-progress sticky z-[9] w-[calc(100%+48px)] xs:w-[calc(100%+60px)] -mx-[24px] xs:-mx-[30px] xl:mx-0 xl:w-full xl:rounded-b-[12px]"
            style={{top}}
            data-name="Section Progress"
        >
            <ol ref={list_ref} className="section-progress-list flex flex-row overflow-x-auto px-[12px] xs:px-[18px]">
                {sections.map((s, i) => (
                    // grow to share spare width, but never shrink below the label: the list scrolls sideways instead
                    <li key={s.id} className="grow shrink-0 basis-auto">
                        <button
                            type="button"
                            onClick={() => go_to(s.id)}
                            aria-current={i === active ? 'step' : undefined}
                            className={`
                                section-progress-item w-full flex flex-col gap-[8px] px-[10px] pt-[12px] pb-[10px]
                                text-[13px] xs:text-[14px] text-start cursor-pointer whitespace-nowrap
                                ${i === active ? 'is-active' : i < active ? 'is-done' : ''}
                            `}
                        >
                            <span>{s.label}</span>
                            <span className="section-progress-track block w-full" aria-hidden="true">
                                <span className="section-progress-fill block" style={{transform: `scaleX(${fills[i] ?? 0})`}}/>
                            </span>
                        </button>
                    </li>
                ))}
            </ol>
        </nav>
    )
}
