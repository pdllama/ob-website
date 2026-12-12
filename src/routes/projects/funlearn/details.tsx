import DetailSection, { DetailSections } from "@/components/details/detailsection"
import DetailParagraph, { Highlight } from "@/components/details/detailparagraph"
import ButtonLink from "@/components/common/button/buttonlink"

const FIGMA_PROTOTYPES = [
    {label: 'Prototype 1: Younger Audience', href: 'https://www.figma.com/design/l2woVFyJQLoBxQLO902Isj/SEG3125-Storyboard?node-id=0-1&t=OYx7iAbjZ8lwVV5Z-1'},
    {label: 'Prototype 2: Professional', href: 'https://www.figma.com/design/O7Jh2C8PfciM8qp4WwNQU5/SEG3125-Storyboard-2?t=OYx7iAbjZ8lwVV5Z-1'},
]

export default function FunLearnDetails() {
    return (
        <DetailSections>
            <DetailSection title="Storyboarding & Personas">
                <DetailParagraph>
                    The focus of this project was to practice basic <Highlight>UI storyboarding</Highlight>, <Highlight>persona
                    creation</Highlight>, and <Highlight>visual design</Highlight>. UI storyboarding is a process in which we map out
                    a user’s actions from start to finish, outlining the screens that they would see for a given goal. The idea is to
                    map out the process so it is as intuitive and frictionless as possible, because <Highlight>function is secondary
                    to visuals</Highlight> in UI design.
                </DetailParagraph>
            </DetailSection>

            <DetailSection title="Figma Prototypes">
                <DetailParagraph>
                    Different <Highlight>Figma prototypes</Highlight> for the storyboard were made with our persona’s personality,
                    goals, and needs in mind. The first prototype is a more childlike version of the site geared towards younger
                    children, and the goal of the persona is to find more information. While the second prototype is a more
                    professional-looking version where the goal is to sign up quickly and without hassle. The colors, layouts, and
                    typography of each storyboard were carefully made to consider each persona in mind. You can find the Figma
                    prototypes here:
                </DetailParagraph>
                <div className="flex flex-row flex-wrap gap-[12px] xs:gap-[16px]" data-name="Figma Links">
                    {FIGMA_PROTOTYPES.map((f) => (
                        <ButtonLink
                            key={f.href} new_tab
                            color='white' hover_color="accent" size='md' y_padding="py-[0.6rem]" x_padding="px-[24px]"
                            data_name={`${f.label} Button`}
                            to={f.href}
                        >
                            {f.label} ↗
                        </ButtonLink>
                    ))}
                </div>
            </DetailSection>

            <DetailSection title="Final Design">
                <DetailParagraph>
                    The final design primarily uses the second storyboard in design, but includes the same storyboard processes from
                    both personas. It accentuates and improves both designs by streamlining the process for finding more information
                    about special needs tutoring, and easing the signup process.
                </DetailParagraph>
            </DetailSection>
        </DetailSections>
    )
}
