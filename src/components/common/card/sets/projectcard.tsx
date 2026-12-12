import type { Titles } from "@/types/titles"
import { WrappedCard } from "../card"
import "../card.css"
import CardImage from "../cardimage"
import CardBody from "../cardbody"
import CardTitle from "../cardtitle"
import Tags from "../../tag/tags"
import CardDescription from "../carddescription"
import Typography from "../../typography/typography"
import { useNavigate } from "react-router"

type ProjectCardProps = {
    title: string,
    tags: Titles[],
    description: string,
    pkey: string,
    imgAlt: string,
    navLink: string
    featured: boolean //wide layout: image left, info right (stacks like a normal card on narrow screens)
}

export default function ProjectCard({
    title, tags, description, pkey, imgAlt, navLink, featured=false
}:Partial<ProjectCardProps>) {

    const navigate = useNavigate()


    return (
        <WrappedCard
            data_name={`${title} Card`}
            classes='card-glow-tertiary'
            inner_classes={featured ? 'md:flex-row md:items-stretch' : ''}
            list_item={!featured}
            button_wrap={true}
            button_wrap_props={{
                hover_styles: [
                    {className:'img-hover', styles: {'scale': '120%', 'transition': 'scale 0.5s'}},
                    {className: 'body-hover', styles: {'opacity': '20%', 'transition': 'opacity 0.1s'}}
                ],
                onClick: !navLink ? undefined : () => navigate(navLink)
            }}
        >
            <CardImage src={`project-images/${pkey}${featured ? "-featured" : ""}.png`} alt={imgAlt} data_name={`${title} Image`} 
                // featured: 2/5 of the card's width and always the card's full height (cropped to fit, never stretched)
                wrapper_classes={featured ? 'md:w-2/5 md:shrink-0 md:h-auto md:self-stretch md:relative md:min-h-[380px]' : ''}
                classes={`img-hover ${featured ? 'md:absolute md:inset-0 md:[&>div]:h-full' : ''}`}
            />
            <CardBody
                data_name={`${title} Card Body`}
                inner_body_data_name={`${title} Card Information`}
                bg_color='transparent'
                color='white'
                classes={`card-divider-glow-tertiary ${featured ? 'card-divider-left-md md:self-stretch' : ''}`}
                footer={<Typography color='white' type="body3">Read More →</Typography>}
            >
                
                <Tags title={title} tags={tags}/>
                <CardTitle color='white' length={title? title.length : 0} classes={featured ? 'md:text-[40px]' : ''}>{title}</CardTitle>
                <CardDescription color='white' classes={`py-[1rem] opacity-80 ${featured ? '[&>p]:leading-[1.5]' : '[&>p]:line-clamp-3'}`}
                    // inline styles can't use breakpoints, so clamp() scales 22px -> 26px with the screen width instead
                    raw_style={featured ? {fontSize: 'clamp(18px, 2vw, 22px)'} : {}}
                >
                    {description}
                </CardDescription>
            </CardBody>
        </WrappedCard>
    )
}