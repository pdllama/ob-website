import type { Project } from "@/types/projects"
import type { TerminalLine } from "@/partials/effects/terminalloader/terminalloader"

export const LOADER_PROMPT = 'guest@omar-bille:~/projects$'

// small deterministic hash so a project always "builds" with the same numbers
function seeded(key: string) {
    let h = 2166136261
    for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
    return (min: number, max: number) => {
        h = Math.imul(h ^ (h >>> 13), 1274126177)
        return min + ((h >>> 0) % (max - min + 1))
    }
}

/** The fake build log the terminal loader prints before a project page appears. */
export function project_load_script(project: Project): { command: string, lines: TerminalLine[] } {
    const rand = seeded(project.key)
    const k = project.key
    const modules = rand(80, 320)
    const html_kb = (rand(40, 160) / 100).toFixed(2)
    const js_kb = (rand(1800, 2600) / 10).toFixed(2)
    const img_kb = (rand(900, 3200) / 10).toFixed(2)
    const secs = (rand(90, 260) / 100).toFixed(2)

    const tech: TerminalLine[] = project.technologies.map((t) => (
        { kind: 'text', text: `  + ${t}`, delay: 20, tone: 'dim' }
    ))

    return {
        command: `npm run build -- --project=${k}`,
        lines: [
            { kind: 'text', text: '', delay: 20 },
            { kind: 'text', text: '> ob-website@0.0.0 build', delay: 30, tone: 'dim' },
            { kind: 'text', text: `> vite build --project=${k}`, delay: 15, tone: 'dim' },
            { kind: 'text', text: '', delay: 15 },
            { kind: 'text', text: 'vite v8.0.0 building for production...', delay: 90 },
            { kind: 'text', text: 'resolving dependencies...', delay: 60 },
            ...tech,
            { kind: 'progress', label: 'transforming', delay: 40, duration: 350 },
            { kind: 'text', text: `✓ ${modules} modules transformed.`, delay: 20, tone: 'ok' },
            { kind: 'text', text: 'rendering chunks...', delay: 70 },
            { kind: 'text', text: 'computing gzip size...', delay: 70 },
            { kind: 'text', text: `dist/projects/${k}/index.html      ${html_kb.padStart(7)} kB`, delay: 30, tone: 'dim' },
            { kind: 'text', text: `dist/assets/${k}.js                ${js_kb.padStart(7)} kB`, delay: 15, tone: 'dim' },
            { kind: 'text', text: `dist/project-images/${k}.png       ${img_kb.padStart(7)} kB`, delay: 15, tone: 'dim' },
            { kind: 'text', text: `✓ built in ${secs}s`, delay: 60, tone: 'ok' },
            { kind: 'text', text: '', delay: 15 },
            { kind: 'text', text: `launching ${project.title}...`, delay: 70, tone: 'bright' },
        ],
    }
}
