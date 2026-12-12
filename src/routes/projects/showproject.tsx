import { useMemo, useState } from "react";
import { useParams } from "react-router";
import projects_data from "@data/projects.json"
import type { Project } from "@/types/projects";
import UnknownPage from "../unknown/unknown";
import Typography from "@/components/common/typography/typography";
import Tags from "@/components/common/tag/tags";
import ButtonLink from "@/components/common/button/buttonlink";
import useReveal from "@/partials/effects/reveal/usereveal";
import project_details from "./projectdetails";
import ProjectImage from "./projectimage";
import "./showproject.css"
import InfoBoxArea from "@/components/boxes/infoboxarea";
import TimelineBox from "@/components/boxes/infoboxes/timelinebox";
import TechnologiesBox from "@/components/boxes/infoboxes/technologiesbox";
import SkillsBox from "@/components/boxes/infoboxes/skillsbox";
import CodeBackground from "@/partials/effects/codebackground/codebackground";
import TerminalLoader from "@/partials/effects/terminalloader/terminalloader";
import { LOADER_PROMPT, project_load_script } from "./projectloadscript";

const projects = projects_data as unknown as Project[]

export default function ShowProject() {
    const {project_key} = useParams();
    const project = projects.find((p) => p.key === project_key)
    // the terminal loader fills the main area first; the page replaces it once it has faded out
    const [revealed_key, set_revealed_key] = useState<string | null>(null)
    const script = useMemo(() => project && project_load_script(project), [project])

    if (project === undefined || script === undefined) {
        return <UnknownPage type="project"/>
    }

    return (
        <>
        {revealed_key === project.key
            ? <ProjectContent key={project.key} project={project}/>
            : (
                <div className="w-full flex justify-center xl:px-[64px] xs:px-[30px] px-[24px] pt-[1rem] pb-[48px]" data-name="Main">
                    <TerminalLoader
                        key={project.key}
                        prompt={LOADER_PROMPT}
                        command={script.command}
                        lines={script.lines}
                        label={`Loading ${project.title}`}
                        on_reveal={() => set_revealed_key(project.key)}
                    />
                </div>
            )
        }
        </>
    )
}

function ProjectContent({ project }: { project: Project }) {
    const { ref, visible } = useReveal<HTMLElement>()
    const Details = project_details[project.key]

    return (
        <>
        <main
            ref={ref}
            className={`
                reveal ${visible ? 'is-visible' : ''}
                w-full flex justify-center
                xl:px-[64px] xs:px-[30px] px-[24px] pt-[1rem] pb-[48px]
            `}
            tabIndex={-1}
            data-name="Main"
        >
            <CodeBackground/>
            <div className="w-full max-w-[1400px] flex min-[1000px]:flex-row flex-col gap-[20px] min-[1000px]:gap-[48px] items-center">
                <ProjectImage key={project.key} pkey={project.key} alt={project.img_alt}/>

                {/* @container: the title's cqi font size below is a share of this section's width */}
                <section className="@container reveal-item-late flex flex-col gap-[20px] w-full min-[1000px]:items-start items-center" data-name="Basic Information">
                    <Typography
                        type="h1" color="tertiary" classes="w-full min-[1000px]:text-start text-center"
                        // scales with the space it has, so long words like "Pokellections" fit instead of breaking mid-word
                        raw_style={{fontSize: 'clamp(32px, 12cqi, 96px)', overflowWrap: 'normal'}}
                    >
                        {project.title}
                    </Typography>
                    <div className="w-fit">
                        <Tags title={project.title} tags={project.tags}/>
                    </div>
                    <Typography type="body2" color="white" classes="w-full text-start leading-[1.5] opacity-90 max-w-[900px]">{project.long_desc}</Typography>
                    <div className="flex flex-row flex-wrap xs:gap-[24px] gap-[12px] items-center min-[1000px]:justify-start justify-center pt-[8px]" data-name="Button Area">
                        {project.nav_link && (
                            <ButtonLink
                                bg_color='tertiary' color='white' hover_color="accent" size='md' y_padding="py-[0.75rem]"
                                
                                data_name='Live Preview Button'
                                to={project.nav_link}
                            >
                                Live Preview
                            </ButtonLink>
                        )}
                        {project.github && (
                            <ButtonLink
                                color='white' hover_color="accent" size='md' y_padding="py-[0.75rem]"
                                data_name='Github Button'
                                to={project.github}
                            >
                                Github
                            </ButtonLink>
                        )}
                    </div>
                </section>
            </div>
        </main>

        <InfoBoxArea data_name="Project Overview" sticky grid_classes="min-[1000px]:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1.4fr)]">
            <TimelineBox start_date={project.start_date} end_date={project.end_date}/>
            <TechnologiesBox technologies={project.technologies}/>
            <SkillsBox skills={project.developed_skills}/>
        </InfoBoxArea>

        <section
            data-name="Additional Information"
            className="w-full flex justify-center xl:px-[64px] xs:px-[30px] px-[24px] py-[48px]"
        >
            <div className="w-full max-w-[1400px] text-start">
                {Details
                    ? <Details/>
                    : <Typography type='body2' color='white' classes="opacity-60">More details about this project are coming soon.</Typography>
                }
            </div>
        </section>
        </>
    )
}
