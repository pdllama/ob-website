import type { Titles } from "./titles"

type Project = {
    title: string,
    key: string,
    tags: Titles[],
    description: string,
    long_desc: string,
    img_alt: string,
    github: string,
    nav_link: string,
    start_date: string|undefined, // ISO date string
    end_date: string|"present"|undefined, // ISO date string, or "present" if the project is ongoing
    technologies: string[],
    developed_skills: string[]
}

export type {Project}