import type { Project } from "@/types/projects"
import CardArea from "../cardarea"
import ProjectCard from "./projectcard"

type ProjectCardsProps = {
    projects: Project[],
    data_name: string,
    classes: string
}

export default function ProjectCards({projects=[], data_name="Project Cards", classes=""}:Partial<ProjectCardsProps>) {
    return (
        <CardArea data_name={data_name} classes={classes}>
            {projects.map((p) => (
                <ProjectCard
                    key={`${p.key}-card`}
                    title={p.title}
                    tags={p.tags}
                    description={p.description}
                    pkey={p.key}
                    imgAlt={p.img_alt}
                    navLink={`/projects/${p.key}`}
                />
            ))}
        </CardArea>
    )
}
