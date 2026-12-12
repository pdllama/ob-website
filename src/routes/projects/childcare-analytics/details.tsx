import DetailSection, { DetailSections } from "@/components/details/detailsection"
import DetailParagraph, { Highlight } from "@/components/details/detailparagraph"
import PointCards from "@/components/details/pointcards"

export default function ChildcareAnalyticsDetails() {
    return (
        <DetailSections>
            <DetailSection title="Showing Data the Right Way">
                <DetailParagraph>
                    Data rules the world, but there are right and wrong ways to show data. This analytics site is meant to practice
                    <Highlight> choice of chart type</Highlight>, the implementation of the <Highlight>three C’s of chart
                    design</Highlight>, and <Highlight>internationalization</Highlight>. The latter is provided by offering support
                    for English and French, allowing the site to reach a much wider audience and showing them that we care.
                </DetailParagraph>
            </DetailSection>

            <DetailSection title="The Three C’s">
                <DetailParagraph>The three C’s have been implemented as follows:</DetailParagraph>
                <PointCards points={[
                    {
                        title: 'Context',
                        body: <>
                            This refers to how a chart’s visuals are contextualized. It asks the question: What are you trying to say
                            with this chart? In this design we accentuated that by using the <Highlight>right type of chart</Highlight> for
                            each message - a line chart to show trends over time, and a bar chart to compare different data sets (which
                            a bar chart is best at doing). We also outright say what the finding is with the title of each chart,
                            reducing the chance that the user misinterprets the finding.
                        </>,
                    },
                    {
                        title: 'Clutter-Free',
                        body: <>
                            This refers to reducing “chartjunk” as much as possible. In these charts, every single element serves a
                            purpose and the data is presented as simply and efficiently as possible overall.
                        </>,
                    },
                    {
                        title: 'Contrast',
                        body: <>
                            This refers to how the design choices aid the presentation of the chart. The graphs use color-coding to
                            differentiate between the types of data, and further contrast choices were made for each chart. In the line
                            chart, extra tooltip information is provided on hover to provide further context to certain points without
                            cluttering the space, and in the bar chart, the bar categories are placed side by side to allow users to
                            directly compare lengths.
                        </>,
                    },
                ]}/>
                <DetailParagraph>The site also utilizes principles of visual design and Gestalt principles in its design.</DetailParagraph>
            </DetailSection>
        </DetailSections>
    )
}
