import { useSearchParams } from "react-router"
import projects_data from "@data/projects.json"
import type { Project } from "@/types/projects"
import { Titles, title_to_tag } from "@/types/titles"
import Typography from "@/components/common/typography/typography"
import FilterButton from "@/components/common/button/filterbutton"
import ProjectCards from "@/components/common/card/sets/projectcards"
import ProjectCard from "@/components/common/card/sets/projectcard"
import "./projects.css"

const all_projects = projects_data as unknown as Project[]

// the featured project is always shown above the filters, so it's left out of the filtered grid
const FEATURED_KEY = 'pokellections'
const featured = all_projects.find((p) => p.key === FEATURED_KEY)
const projects = all_projects.filter((p) => p.key !== FEATURED_KEY)

// only offer tags that at least one project actually has, in the order of the Titles enum
const available_tags = Object.values(Titles).filter((t) => projects.some((p) => p.tags.includes(t)))

/**
 * Featured project, tag filters and the filtered card grid. Shared by the /projects page and the homepage
 * (which passes filters={false}: no filter buttons or count, every other project shown).
 * Renders a fragment, so the caller's container sets the gap; it must sit inside a `reveal` container (usereveal.ts).
 */
export default function ProjectsListing({ filters = true }: { filters?: boolean }) {

    const [search_params, set_search_params] = useSearchParams()

    // the filter lives in the URL (?tag=ui_design) so it can be shared and survives a refresh
    const param = search_params.get('tag')
    const active_tag = filters ? available_tags.find((t) => t === param) ?? null : null

    const shown = active_tag ? projects.filter((p) => p.tags.includes(active_tag)) : projects

    const select_tag = (tag:Titles|null) => {
        set_search_params(tag ? {tag} : {}, {replace: true, preventScrollReset: true})
    }

    return (
        <>
        {featured && (
            <section className="flex flex-col gap-[12px] w-full reveal-item-late" data-name="Featured Project">
                <Typography type='body3' color='white' classes="text-start opacity-70 uppercase tracking-[0.12em]">Featured Project</Typography>
                <ProjectCard
                    featured
                    title={featured.title}
                    tags={featured.tags}
                    description={featured.long_desc}
                    pkey={featured.key}
                    imgAlt={featured.img_alt}
                    navLink={`/projects/${featured.key}`}
                />
            </section>
        )}

        <div className="flex flex-col gap-[24px] w-full reveal-item-late">
            {filters && <>
            <div className="flex flex-row flex-wrap items-center gap-[12px]" role="group" aria-label="Filter projects by tag" data-name="Tag Filters">
                <FilterButton label="All" active={active_tag === null} onClick={() => select_tag(null)}/>
                {available_tags.map((t) => (
                    <FilterButton key={t} label={title_to_tag[t]} active={active_tag === t} onClick={() => select_tag(t)}/>
                ))}
            </div>

            <Typography type='body3' color='white' classes="text-start opacity-70" >
                <span aria-live="polite">
                    {shown.length} {shown.length === 1 ? 'project' : 'projects'}
                    {active_tag ? ` tagged ${title_to_tag[active_tag]}` : ''}
                </span>
            </Typography>
            </>}

            {shown.length === 0 ? (
                <Typography type='body2' color='white' classes="text-start">No projects with this tag yet.</Typography>
            ) : (
                // re-keyed on the filter so the cards fade in again whenever it changes
                <ProjectCards key={active_tag ?? 'all'} projects={shown} classes="filter-fade"/>
            )}
        </div>
        </>
    )
}
