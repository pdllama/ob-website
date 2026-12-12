import Typography from "../../common/typography/typography"
import InfoBox from "../infobox"

type SkillsBoxProps = {
    skills: string[]
    label: string
}

/** The project's developed_skills as chips: white text on a purple-tinted chip, so they read apart from the green technology chips. */
export default function SkillsBox({skills=[], label='Developed Skills'}:Partial<SkillsBoxProps>) {
    return (
        <InfoBox label={label}>
            <ul className="flex flex-row flex-wrap gap-[8px] justify-center min-[1000px]:justify-start" data-name="Skills List">
                {skills.map((s) => (
                    <li key={s} className="tech-chip skill-chip rounded-[10px] px-[12px] py-[4px]">
                        <Typography type='body3' color='white'>{s}</Typography>
                    </li>
                ))}
            </ul>
        </InfoBox>
    )
}
