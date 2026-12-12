import DetailSection, { DetailSections } from "@/components/details/detailsection"
import DetailParagraph, { Highlight } from "@/components/details/detailparagraph"

export default function MemoryMazeDetails() {
    return (
        <DetailSections>
            <DetailSection title="Gestalt Principles">
                <DetailParagraph>
                    The focus of this project was to practice <Highlight>Gestalt principles</Highlight>. The Gestalt principles are
                    fundamental UI/UX principles that dictate how to control the perception of grouping among different elements.
                    It’s a formal name for common design decisions that people often do unknowingly, like giving related items the
                    same size/color (principle of similarity), putting them closer together (proximity) or in the same container
                    (common region), or moving important items to the foreground (figure-ground).
                </DetailParagraph>
                <DetailParagraph>
                    A lot of design decisions intentionally apply the Gestalt principles of design during the gameplay, including the
                    principle of similarity, the principle of continuation and connectedness, and common region.
                </DetailParagraph>
            </DetailSection>

            <DetailSection title="Other Goals">
                <DetailParagraph>
                    Some other goals included practicing Javascript (the game aspect lends itself to using a lot of logic) and
                    creating personas while balancing their goals with the design. The site uses a primarily poppy,
                    attention-grabbing design while retaining a little bit of professionalism. <Highlight>Figma</Highlight> and <Highlight>personas</Highlight> were
                    used to storyboard different designs to come up with a final design.
                </DetailParagraph>
            </DetailSection>
        </DetailSections>
    )
}
