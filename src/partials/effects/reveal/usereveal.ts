import { useEffect, useRef, useState } from "react"
import "./reveal.css"

/**
 * Returns a ref and a `visible` flag that turns true the first time the element
 * scrolls into view. Pair it with the `reveal` / `is-visible` classes in reveal.css.
 */
export default function useReveal<T extends HTMLElement>(threshold = 0.15) {
    const ref = useRef<T>(null)
    const [visible, set_visible] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                set_visible(true)
                observer.disconnect()
            }
        }, { threshold })

        observer.observe(el)
        return () => observer.disconnect()
    }, [threshold])

    return { ref, visible }
}
