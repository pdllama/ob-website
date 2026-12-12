import DetailSection, { DetailSections } from "@/components/details/detailsection"
import DetailParagraph, { Highlight } from "@/components/details/detailparagraph"
import PointCards from "@/components/details/pointcards"

export default function CatMartDetails() {
    return (
        <DetailSections>
            <DetailSection title="Interactive Processes">
                <DetailParagraph>
                    When interacting with a site, users will undergo many different types of <Highlight>interactive
                    processes</Highlight>. These are the types of interactions they have based on their goal. This project focuses on
                    some of the common interactive processes people undergo in websites, including <Highlight>following
                    instructions</Highlight>, <Highlight>exploring</Highlight>, and <Highlight>communicating with the site</Highlight>.
                    They utilize industry standards and align themselves as best they can with users’ own mental models to make the
                    processes as frictionless as possible.
                </DetailParagraph>
                <DetailParagraph>
                    The following instructions process occurs when users finish their order, and the site facilitates this process
                    by including the steps at the top of the page and details which steps of the process they’re on. The explore
                    process occurs when users browse, and the items are organized into sensible categories and subcategories that
                    align with industry standards. Lastly, the communicative process occurs once the site asks for feedback after
                    users complete their order, and it is introduced specifically at the end to reduce frustration and consequently
                    increase the odds they actually do provide meaningful feedback.
                </DetailParagraph>
            </DetailSection>

            <DetailSection title="Verbal Communication">
                <DetailParagraph>
                    The design of <Highlight>verbal communication</Highlight> is also accentuated in this project. While visuals
                    dominate many design considerations in UI design, verbal communication shouldn’t be ignored (especially when
                    certain information can only be provided via text). The tone of text content should match
                    the <Highlight>communicative purpose</Highlight> of the content. In this project’s case, we identified three
                    different intentions:
                </DetailParagraph>
                <PointCards points={[
                    {
                        title: 'Incite to Action',
                        body: <>
                            Seen in the homepage with sentences like “Save up to 50% on these fast-selling deals!” and throughout the
                            order process when it says “Enter x information below”. The former utilizes FOMO to encourage users to buy
                            the deals, while the latter is more declarative to explicitly tell the users the instructions of the
                            process. Both fulfill the purpose of telling the user what to do and encouraging them to do so.
                        </>,
                    },
                    {
                        title: 'Inform',
                        body: <>
                            Many informative phrases in the site use short, subject-less phrases to simplify the phrase specifically
                            for the purpose. However, the “Your order has been processed” at the end of the order includes the subject
                            (your) to round out the sentence and follow industry standards.
                        </>,
                    },
                    {
                        title: 'Engage in a Connection',
                        body: <>
                            Cute phrases like “Purrfect Deals” in the homepage and “We’d a-purr-eciate your feedback” at the end of an
                            order add a little personality and invite users to relate to the website.
                        </>,
                    },
                ]}/>
            </DetailSection>

            <DetailSection title="Usability Heuristics">
                <DetailParagraph>
                    Lastly, the website was evaluated through the <Highlight>10 usability heuristics</Highlight> of UI. These are 10
                    characteristics of a website or UI that can be used to evaluate its efficacy and usability. We found that the UI
                    had implemented the 10 heuristics which showcases the effectiveness the UI is as a whole.
                </DetailParagraph>
            </DetailSection>
        </DetailSections>
    )
}
