import useReveal from "@/partials/effects/reveal/usereveal"
import Typography from "@/components/common/typography/typography"
import CodeBackground from "@/partials/effects/codebackground/codebackground"
import ProjectsListing from "./projectslisting"

export default function Projects() {

    const { ref, visible } = useReveal<HTMLElement>()

    return (
        <main
            ref={ref}
            className={`
                reveal ${visible ? 'is-visible' : ''}
                content-stretch flex flex-col items-center relative w-full
                xl:px-[64px] xs:px-[30px] px-[24px]
                pt-[1rem] pb-[40px]
            `}
            tabIndex={-1}
            data-name="Main"
        >
            <CodeBackground/>
            <div className="content-stretch flex flex-col items-start gap-[24px] max-w-[1400px] w-full relative">
                <div className="flex flex-col justify-center leading-[0] relative shrink-0 tracking-[-2.25px] reveal-item">
                    <Typography type='h1' color='tertiary' classes="text-start">Projects</Typography>
                </div>

                <ProjectsListing/>
            </div>
        </main>
    )
}
