import BoxLabel from "@/components/boxes/boxlabel"
import CodeBackground from "@/partials/effects/codebackground/codebackground"
import useReveal from "@/partials/effects/reveal/usereveal"
import { about_headline, about_links, about_paragraphs, profile_image } from "@data/about"
import LinkCard from "./linkcard"
import "@/components/common/card/card.css"
import "./about.css"

// each headline word starts this much after the previous one
const WORD_STAGGER = 0.15

// Each block has its own reveal container (usereveal.ts) so it animates when it scrolls into view.
// They mustn't be nested: `.reveal.is-visible .reveal-item` would let an outer one start an inner one's items early.

function Headline() {
    const { ref, visible } = useReveal<HTMLHeadingElement>()

    return (
        // @container: the headline's font size is a share of this wrapper's width (about.css)
        <div className="@container w-full">
        <h1 ref={ref} className={`reveal ${visible ? 'is-visible' : ''} about-headline text-tertiary text-start w-full`} data-name="Headline">
            {about_headline.map((word, i) => (
                <span key={word}>
                    <span className="about-headline-word reveal-item inline-block" style={{animationDelay: `${i * WORD_STAGGER}s`}}>
                        {word}<span className="about-headline-dot">.</span>
                    </span>
                    {i < about_headline.length - 1 && ' '}
                </span>
            ))}
        </h1>
        </div>
    )
}

function AboutMe() {
    const { ref, visible } = useReveal<HTMLElement>()

    return (
        <section
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} flex flex-col gap-[12px] w-full`}
            data-name="About Me"
            aria-labelledby="about-me-label"
        >
            <div id="about-me-label" className="text-start reveal-item"><BoxLabel>About Me</BoxLabel></div>
            <div className="reveal-item-late card-glow-tertiary rounded-[12px] p-[24px] xs:p-[32px] xl:p-[40px] w-full flex md:flex-row flex-col items-center gap-[28px] md:gap-[40px] xl:gap-[56px]">
                <img
                    src={profile_image}
                    alt="Portrait of Omar"
                    className="about-photo shrink-0 aspect-square object-cover w-[200px] xs:w-[240px] md:w-[260px] xl:w-[320px]"
                />
                <div className="flex flex-col gap-[18px] w-full">
                    {about_paragraphs.map((text, i) => (
                        <p key={i} className="about-paragraph body2 text-start max-w-[860px]">{text}</p>
                    ))}
                </div>
            </div>
        </section>
    )
}

function MyLinks() {
    const { ref, visible } = useReveal<HTMLElement>()

    return (
        <section
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} flex flex-col gap-[12px] w-full`}
            data-name="My Links"
            aria-labelledby="my-links-label"
        >
            <div id="my-links-label" className="text-start reveal-item"><BoxLabel>My Links</BoxLabel></div>
            <ul className="reveal-children-late grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[16px] w-full">
                {about_links.map((link) => <LinkCard key={link.href} link={link}/>)}
            </ul>
        </section>
    )
}

export default function About() {
    return (
        <main
            className={`
                content-stretch flex flex-col items-center relative w-full
                xl:px-[64px] xs:px-[30px] px-[24px]
                pt-[1rem] pb-[48px]
            `}
            tabIndex={-1}
            data-name="Main"
        >
            <CodeBackground/>
            <div className="content-stretch flex flex-col items-start gap-[40px] max-w-[1400px] w-full relative">
                <Headline/>
                <AboutMe/>
                <MyLinks/>
            </div>
        </main>
    )
}
