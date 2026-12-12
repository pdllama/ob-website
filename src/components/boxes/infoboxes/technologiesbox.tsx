import Typography from "../../common/typography/typography"
import InfoBox from "../infobox"

type TechnologiesBoxProps = {
    technologies: string[]
    label: string
}

export default function TechnologiesBox({technologies=[], label='Technologies'}:Partial<TechnologiesBoxProps>) {
    return (
        <InfoBox label={label}>
            <ul className="flex flex-row flex-wrap gap-[8px] justify-center min-[1000px]:justify-start" data-name="Technologies List">
                {technologies.map((t) => (
                    <li key={t} className="tech-chip rounded-[10px] px-[12px] py-[4px]">
                        <Typography type='body3' color='accent'>{t}</Typography>
                    </li>
                ))}
            </ul>
        </InfoBox>
    )
}
