import Typography from "@/components/common/typography/typography"
import type { appcolor } from "@/types/colors"
import type { TypographyType } from "@/types/typography_types"
import { useEffect, useState } from "react"
import FlashingText from "./flashingtext"


type ChangingTextProps = {
    texts: string[],
    text_type: TypographyType,
    color: appcolor,
    classes: string,
    stay_duration: number //seconds that a text stays as it is
    empty_duration: number //seconds that the text stays empty for a little bit
    type_speed: number //ms per character when typing
    erase_speed: number //ms per character when erasing
    erase_pause: number //ms to hesitate after deleting the first character
}

export default function ChangingText({
    texts=['placeholder'], text_type='body', color='accent', classes='',
    stay_duration=5, empty_duration=1, type_speed=70, erase_speed=20, erase_pause=500
}:Partial<ChangingTextProps>) {

    const [text, set_text] = useState(texts[0])
    const [typing, set_typing] = useState(false)

    // texts is usually a fresh array each render, so restart only when its contents change
    const texts_key = texts.join('\u0000')

    useEffect(() => {
        if (texts.length < 2) return

        const reduce_motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        let timer: number | undefined
        let idx = 0
        let shown = texts[0]

        const wait = (ms: number, next: () => void) => { timer = window.setTimeout(next, ms) }
        const show = (value: string) => { shown = value; set_text(value) }

        const erase = () => {
            if (shown.length === 0) {
                set_typing(false)
                wait(empty_duration * 1000, start_typing)
                return
            }
            show(shown.slice(0, -1))
            wait(erase_speed, erase)
        }

        const start_typing = () => {
            set_typing(true)
            type()
        }

        const type = () => {
            const target = texts[idx]
            if (shown === target) {
                set_typing(false)
                wait(stay_duration * 1000, next_text)
                return
            }
            show(target.slice(0, shown.length + 1))
            wait(type_speed, type)
        }

        const next_text = () => {
            idx = (idx + 1) % texts.length
            if (reduce_motion) {
                show(texts[idx])
                wait(stay_duration * 1000, next_text)
                return
            }
            // delete one character, then hesitate before erasing the rest, like a person would
            set_typing(true)
            show(shown.slice(0, -1))
            wait(erase_pause, erase)
        }

        wait(stay_duration * 1000, next_text)
        return () => {
            window.clearTimeout(timer)
            set_typing(false)
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [texts_key, stay_duration, empty_duration, type_speed, erase_speed, erase_pause])

    return (
        <Typography type={text_type} color={color} classes={classes}>
            <span className="sr-only">{texts.join(' / ')}</span>
            {/* Every text is stacked invisibly in the same grid cell so the heading
                always reserves the height of the tallest one, at any screen width. */}
            <span aria-hidden className="grid justify-items-center">
                {texts.map((t) => (
                    <span key={t} className="invisible [grid-area:1/1]">{t}|</span>
                ))}
                <span className="[grid-area:1/1]">
                    {text}<FlashingText text="|" force_visible={typing}/>
                </span>
            </span>
        </Typography>
    )
}
