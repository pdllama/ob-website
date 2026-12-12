import { useEffect, useEffectEvent, useRef, useState } from "react"
import "./terminalloader.css"

export type TerminalLine =
    | { kind: 'text', text: string, delay: number, tone?: 'dim' | 'ok' | 'bright' } // delay: ms before the line prints
    | { kind: 'progress', label: string, delay: number, duration: number }          // a bar that fills in place over `duration` ms

type TerminalLoaderProps = {
    prompt: string,         // e.g. "guest@ob-website:~/projects$"
    command: string,        // typed out after the prompt
    lines: TerminalLine[],  // printed one after another once the command is "entered"
    label: string,          // what screen readers hear while it plays
    on_reveal: () => void,  // called once the terminal has faded out, so the page can take its place
}

const START_DELAY = 200     // cursor blinks on an empty prompt before typing starts
const TYPE_MIN = 10         // per-character typing speed is randomised between these, so it reads as a person typing
const TYPE_MAX = 26
const ENTER_PAUSE = 150     // hesitation before "pressing enter"
const PROGRESS_TICK = 30
const END_PAUSE = 250       // last line stays on screen for a moment
const FADE_OUT = 300        // keep in sync with .terminal-loader.is-exiting in terminalloader.css
const BAR_WIDTH = 20

/**
 * Fake shell window that sits in the page's main content area: types `command`, "presses enter",
 * prints `lines`, then fades out and hands over to the page (on_reveal fires once the fade ends).
 * Any key (except Tab), or a click/tap on the terminal, skips straight to the fade.
 * Skipped entirely with prefers-reduced-motion.
 */
export default function TerminalLoader({ prompt, command, lines, label, on_reveal }: TerminalLoaderProps) {
    const [typed, set_typed] = useState(0)
    const [entered, set_entered] = useState(false)
    const [shown, set_shown] = useState(0)
    const [progress, set_progress] = useState<Record<number, number>>({})
    const [exiting, set_exiting] = useState(false)
    const [gone, set_gone] = useState(false)
    const box_ref = useRef<HTMLDivElement>(null)
    const screen_ref = useRef<HTMLDivElement>(null)

    const reveal = useEffectEvent(() => on_reveal())

    useEffect(() => {
        let timer: number | undefined
        let finished = false
        const wait = (ms: number, next: () => void) => { timer = window.setTimeout(next, ms) }

        const finish = (fade = true) => {
            if (finished) return
            finished = true
            window.clearTimeout(timer)
            const hand_over = () => { set_gone(true); reveal() }
            if (!fade) { hand_over(); return }
            set_exiting(true)
            wait(FADE_OUT, hand_over)
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            wait(0, () => finish(false))
            return () => window.clearTimeout(timer)
        }

        let chars = 0
        const type = () => {
            chars++
            set_typed(chars)
            if (chars < command.length) wait(TYPE_MIN + Math.random() * (TYPE_MAX - TYPE_MIN), type)
            else wait(ENTER_PAUSE, enter)
        }

        const enter = () => {
            set_entered(true)
            print(0)
        }

        const print = (idx: number) => {
            if (idx >= lines.length) { wait(END_PAUSE, finish); return }
            const line = lines[idx]
            wait(line.delay, () => {
                set_shown(idx + 1)
                if (line.kind === 'progress') fill(idx, 0, line.duration)
                else print(idx + 1)
            })
        }

        const fill = (idx: number, elapsed: number, duration: number) => {
            const pct = Math.min(100, Math.round((elapsed / duration) * 100))
            set_progress((p) => ({ ...p, [idx]: pct }))
            if (pct >= 100) { print(idx + 1); return }
            // uneven steps, like a real build that stalls on some files
            wait(PROGRESS_TICK, () => fill(idx, elapsed + PROGRESS_TICK * (0.4 + Math.random() * 1.6), duration))
        }

        const skip = (e: Event) => {
            // let Tab and shortcuts through so the nav stays usable while it plays
            if (e instanceof KeyboardEvent && (e.key === 'Tab' || e.metaKey || e.ctrlKey || e.altKey)) return
            finish()
        }

        const box = box_ref.current
        window.addEventListener('keydown', skip)
        box?.addEventListener('pointerdown', skip)
        wait(START_DELAY, command.length ? type : enter)

        return () => {
            window.clearTimeout(timer)
            window.removeEventListener('keydown', skip)
            box?.removeEventListener('pointerdown', skip)
        }
    }, [command, lines])

    // keep the newest line in view when the output is taller than the screen
    useEffect(() => {
        const el = screen_ref.current
        if (el) el.scrollTop = el.scrollHeight
    }, [shown, entered])

    if (gone) return null

    return (
        <div ref={box_ref} className={`terminal-loader ${exiting ? 'is-exiting' : ''}`} role="status" aria-label={label} data-name="Terminal Loader">
            <div ref={screen_ref} className="terminal-loader-screen" aria-hidden="true">
                <p className="terminal-line">
                    <span className="terminal-prompt">{prompt}</span>{' '}
                    {command.slice(0, typed)}
                    {!entered && <span className="terminal-cursor"/>}
                </p>

                {lines.slice(0, shown).map((line, i) => {
                    if (line.kind === 'progress') {
                        const pct = progress[i] ?? 0
                        const filled = Math.round((pct / 100) * BAR_WIDTH)
                        return (
                            <p key={i} className="terminal-line">
                                {line.label} [{'█'.repeat(filled)}{'░'.repeat(BAR_WIDTH - filled)}] {String(pct).padStart(3)}%
                            </p>
                        )
                    }
                    return <p key={i} className={`terminal-line ${line.tone ? `tone-${line.tone}` : ''}`}>{line.text || ' '}</p>
                })}

                {entered && !exiting && shown >= lines.length && (
                    <p className="terminal-line"><span className="terminal-cursor"/></p>
                )}
            </div>
            <p className="terminal-loader-hint" aria-hidden="true">press any key to skip</p>
        </div>
    )
}
