import DetailSection, { DetailSections } from "@/components/details/detailsection"
import DetailParagraph, { Highlight } from "@/components/details/detailparagraph"
import PointCards from "@/components/details/pointcards"
import SectionProgress, { type ProgressSection } from "@/components/details/sectionprogress"

// order and short labels for the sticky progress bar; ids match the DetailSections below
const SECTIONS: ProgressSection[] = [
    {id: 'pk-background', label: 'Background'},
    {id: 'pk-early-development', label: 'Early Development'},
    {id: 'pk-state-management', label: 'State Management'},
    {id: 'pk-backend', label: 'Backend & Auth'},
    {id: 'pk-sheets', label: 'Google Sheets API'},
    {id: 'pk-security', label: 'Security'},
    {id: 'pk-deployment', label: 'Deployment'},
    {id: 'pk-impact', label: 'Impact'},
    {id: 'pk-weaknesses', label: 'Weaknesses'},
    {id: 'pk-lessons', label: 'Lessons Learned'},
    {id: 'pk-future', label: 'Future Plans'},
]

const index_of = (id: string) => SECTIONS.findIndex((s) => s.id === id) + 1

export default function PokellectionsDetails() {
    return (
        <div className="flex flex-col gap-[40px] w-full">
            <SectionProgress sections={SECTIONS} label="Pokellections sections"/>

            <DetailSections>
                <DetailSection id="pk-background" index={index_of('pk-background')} title="Background">
                    <DetailParagraph>
                        There are many different types of pokeballs that you can catch the little creatures in. Some players opt to
                        collect almost every pokemon in some of the 11 rarest pokeballs, but these types of collection require tracking
                        hundreds of pokemon across 11 types of balls, resulting in thousands of individual items to track. Many
                        collectors use google/excel sheets to track these collections, and this works fine for the most part as long as
                        they keep track of all the moving parts. But users could use a more specialized solution that makes collecting
                        easier.
                    </DetailParagraph>
                    <DetailParagraph>
                        Pokellections was created to tackle this problem. This was the first project that was started after learning
                        web development, and it is definitely one of the more ambitious ones. The primary goal of this project was to
                        learn through experience.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-early-development" index={index_of('pk-early-development')} title="Early Development">
                    <DetailParagraph>
                        System organization was the first design question the project faced. To maximize learning, it was decided that
                        the <Highlight>backend and frontend would be created and deployed separately</Highlight> to mimic real-world
                        modular systems. Additionally, a private <Highlight>API</Highlight> would have to be created to store
                        informational constants about, for example, which pokemon could be legally stored in specific pokeballs (as
                        sometimes it was not possible to obtain a specific combination). The APIs that were out at the time did not
                        sufficiently provide enough information for the project’s use case, so because one would have to be made from
                        scratch, it only made more and more sense to separate backend and frontend logic systematically.
                    </DetailParagraph>
                    <DetailParagraph>
                        The other design question was how to store data. The only database system that we’d been exposed to at this
                        point was <Highlight>MongoDB</Highlight>, a No-SQL database management system, and so MongoDB was used. In
                        hindsight, this ended up pretty effective as the fields within each pokemon/ball combo needed to exist/not exist
                        depending on if that characteristic was possible on that combo or not. However, the current schema design can
                        use improvement.
                    </DetailParagraph>
                    <DetailParagraph>
                        After these crucial design questions were answered, early development began by constructing the basic app
                        routing and the basic fetch requests between the systems.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-state-management" index={index_of('pk-state-management')} title="State Management">
                    <DetailParagraph>
                        State management is the focal point of any web application. To manage the state, <Highlight>React
                        Redux</Highlight> was used to manage a <Highlight>state store</Highlight> across multiple React components. Redux
                        toolkit creates slices which containerize a section of the store and its dispatchers. It tracks store
                        subscriptions and, when a part of the store changes, it re-renders only the components which are subscribed to
                        those parts, facilitating the management of complex state logic. A majority of the development time was spent
                        on this section alone.
                    </DetailParagraph>
                    <DetailParagraph>
                        State usage is heaviest when on the show collection page, and when editing a collection. Thought was put into
                        which pieces of data needed to be put into the store and which ones didn’t. Further thought was put into how to
                        design the slices of the store and its dispatchers. Because the edit page could be accessed directly from the
                        show page if authorized, a lot of the data that would remain mostly unchanged if users weren’t authorized to
                        change it (like the collection items themselves) was initialized in the store regardless. Furthermore, because
                        the client needed to fetch the server data on load, some sort of transition from unloaded to loaded was
                        required, which was also a job of the store.
                    </DetailParagraph>
                    <DetailParagraph>
                        It was super important to only provide store data to components if they required it. Managing which components
                        were re-rendered given a certain action was a tricky and complex process. Advanced <Highlight>selectors</Highlight> were
                        often used so that each component only selects a specific data or computation based on the data. For example,
                        the collection progress was tracked by calculating the amount of items that were owned compared to the total
                        amount of items to collect, and selecting that amount. These have the advantage of <Highlight>memoizing</Highlight> the
                        result meaning the progress component would only re-render if the function returned a different result. It gets
                        even more complicated when these selectors return object literal data, meaning the memoization didn’t work
                        correctly and other workarounds would have to be implemented.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-backend" index={index_of('pk-backend')} title="Backend Routing, Authentication, Authorization">
                    <DetailParagraph>
                        Users have to sign up to use the application - this is unavoidable since we need their information to link
                        their stored collection to. The application utilizes a simple login flow with a local implementation of
                        the <Highlight>passport.js</Highlight> package. Both authentication and authorization have their
                        own <Highlight>middleware</Highlight> functions and they are placed in the appropriate routes.
                    </DetailParagraph>
                    <DetailParagraph>
                        Since the beginning, the backend routing was designed to be sensible and align with REST structure. GET
                        /collections gets a list of all collections, POST /collections creates a new collection, GET /collections/:id
                        gets a specific collection, PUT /collections/:id edits the collection, etc.. However, the latter route had
                        special considerations because of the sheer amount of elements of collections that can be changed. Users can
                        change the scope of a collection in different ways, the characteristics of each item of a collection, the name
                        of a collection, and much more. To handle this, it was decided to use a key within the body to handle any type
                        of edit that could be made. In hindsight, a route for each one would be more efficient and readable.
                    </DetailParagraph>
                    <DetailParagraph>
                        Securing authentication and authorization within the application was handled frontend and backend to follow
                        standard software safety guidelines.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-sheets" index={index_of('pk-sheets')} title="Google Sheets API Integration">
                    <DetailParagraph>
                        As mentioned previously, the standard solution to the collection tracking problem within this space is google
                        sheets. Pokellections integrates with google sheets using the <Highlight>Google Sheets API</Highlight> to import
                        users’ collections without the hassle of transferring manually.
                    </DetailParagraph>
                    <DetailParagraph>
                        The entire import flow works by prompting users for basic information about the sheet including the link, ball
                        columns, and row span. From there, a complex algorithm is used to detect which pokemon each row’s data points to
                        and build the collection from there. Certain information was communicated to users including certain name
                        formats (for pokemon) that the algorithm could not detect and a specific form of data presentation within the
                        sheet that resulted in an un-importable collection.
                    </DetailParagraph>
                    <DetailParagraph>
                        Error handling was a major concern throughout the process. Two broad error types were identified: <Highlight>API
                        connection errors</Highlight> and <Highlight>import errors</Highlight>. API connection errors occurred when the
                        communication to the Google Sheets API itself was faulty - either the data received was unexpected, the app
                        wasn’t authorized to view the sheet, or some other error. Many of the common connection errors were handled, and
                        the user input was checked on the front and backend so there weren’t any unexpected errors to handle
                        (<Highlight>never trust user input!</Highlight>). Import errors occurred when the algorithm failed for a row of
                        data at some point, which could be for a variety of reasons: the sheet row came in an unexpected format, the
                        pokemon the row belonged to could not be identified, etc.. Whenever a row fails, the algorithm flags the error
                        and the reason for it, and sends that data along to the frontend. That way, the user gets an accurate list of
                        which rows were not imported correctly and an idea for why it didn’t work.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-security" index={index_of('pk-security')} title="Security">
                    <DetailParagraph>
                        Security was an important aspect of the design philosophy and a lot of research was performed to uphold it.
                        Authentication and authorization are performed at <Highlight>both the frontend and backend
                        sections</Highlight> of the application - in the frontend with Protected and Private routes, and in the backend
                        with authentication/authorization middleware. This makes the security more robust and protects the application
                        even when the backend IP is visible.
                    </DetailParagraph>
                    <DetailParagraph>
                        The decision to separate the frontend and backend into separate servers lends itself to higher security -
                        because the frontend doesn’t interact directly with the database, the <Highlight>database is obfuscated from
                        the interface much further</Highlight>. Attackers will have a much harder time figuring out the database URL if
                        they wished to extract data or maliciously alter data. Basic database security was also implemented - only the
                        backend can perform operations, and passwords were hashed and salted with the <Highlight>bcrypt npm
                        package</Highlight> (we also enforce that users select a strong password!). All of these come together to make
                        the database and user accounts extremely difficult to attack.
                    </DetailParagraph>
                    <DetailParagraph>
                        Malicious user input is one of the most common ways to perform web application attacks, and Pokellections also
                        handles that. There are only a handful of places to input text data - on the sign-up or login pages, to input an
                        email in the forgot password/user settings page, and to input a user profile description. React has their own
                        built-in measures to escape HTML tags and input, but care is also taken to sanitize input.
                    </DetailParagraph>
                    <DetailParagraph>
                        Not a single environment variable is exposed to the public within the GitHub or otherwise.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-deployment" index={index_of('pk-deployment')} title="Deployment">
                    <DetailParagraph>
                        Pokellections was first deployed a year after development, in September 2024. It is deployed
                        through <Highlight>Koyeb</Highlight> who manages both the frontend and backend on separate instances, and the
                        database is deployed through the <Highlight>official MongoDB platform</Highlight>. The program files are
                        centralized in one folder, and the Koyeb instances deploy frontend and backend subdirectories each with their
                        own npm packages, technologies, and environment variables. They have a smooth CI/CD flow that automatically
                        collects the latest commit of the project and redeploys the instances.
                    </DetailParagraph>
                    <DetailParagraph>
                        The application was not initially designed with CI/CD in mind, so the official platforms greatly aided in
                        ensuring the deployment was smooth.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-impact" index={index_of('pk-impact')} title="Impact">
                    <DetailParagraph>
                        The application was advertised to relevant communities and websites upon launch. Some users expressed the same
                        friction when using google sheets for this purpose and were happy to see an alternative like this. Many of them
                        offered valuable feedback on the kinds of features they wanted to see.
                    </DetailParagraph>
                    <DetailParagraph>
                        As of 2026, the application serves <Highlight>over 50 users</Highlight> with many types of collections.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-weaknesses" index={index_of('pk-weaknesses')} title="Weaknesses">
                    <DetailParagraph>
                        When the app is loaded in the homepage, there is a central message that says “Some pages are not yet built for
                        mobile”. Indeed, <Highlight>responsive design is a major weakness</Highlight> of the site that was not baked
                        into the design from the start (mostly because I didn’t know how to do it that well at the time!). While many of
                        the most crucial pages have been revisited and redesigned for mobile responsiveness (including the show/edit
                        collection pages, which required an entirely new design to make work in narrow screens), some important pages
                        like the new collection page remain awkward.
                    </DetailParagraph>
                    <DetailParagraph>
                        While the backend file structure organization is pretty solid, the frontend component organization needs some
                        work. Some components that are used in many different pages are in certain directories that indicate
                        specialized use, and some larger components should be broken into separate files. With the sheer scale of the
                        project along with my relative inexperience, a lot of component design was left for later once I could “get a
                        better sense for where these components would be used”. Unfortunately, <Highlight>tech debt was
                        inevitable</Highlight>.
                    </DetailParagraph>
                    <DetailParagraph>
                        The application was not designed with CI/CD in mind, which is a major weakness. There were <Highlight>no tests
                        designed</Highlight> to ensure updates didn’t cause any undue bugs, making it a manual task which could not
                        catch bugs in the production environment (there were many bugs/quirks like that!). There’s also no
                        documentation which makes it a difficult task for anyone to contribute to the project. Originally, there weren’t
                        any systems developed to report updates or notify users - that had to be added after. It made many
                        post-deployment actions a lot harder.
                    </DetailParagraph>
                    <DetailParagraph>
                        Lastly, the UI of the website could be vastly improved. The design decisions didn’t have a lot of thought put
                        into them, and it shows - the website looks visually dated. There are some elements that have a lot of UI design
                        consideration and many others that were slapped on. Later updates focused on adding more and more features,
                        which further left UI design off to the side.
                    </DetailParagraph>
                </DetailSection>

                <DetailSection id="pk-lessons" index={index_of('pk-lessons')} title="Lessons Learned">
                    <PointCards numbered={false} points={[
                        {
                            title: 'Clear Design from the Beginning',
                            body: <>
                                Many aspects of the design, including how to implement responsiveness, theming, and UI components, need
                                to be locked in from the start to reduce tech debt. This is especially important if you’re planning to
                                add more features later on, as the design issues will only pile up more and more as time goes on.
                            </>,
                        },
                        {
                            title: 'Modularity',
                            body: <>
                                Certain frontend and backend components have large walls of code for one reason or another. While much
                                of the functions and components <Highlight>are</Highlight> constructed from modular parts, some one-use
                                sections were very lengthy even after breaking them into different components. An improved strategy
                                could be used for better readability.
                            </>,
                        },
                        {
                            title: 'CI/CD Integration',
                            body: <>
                                You’ve designed an application and publicized it - that’s awesome. But what happens next? How do you
                                make sure it continues to function? This application needed to have systems in place to make sure
                                updates don’t break things and to make the lives of future developers (including future me!) easier.
                            </>,
                        },
                    ]}/>
                </DetailSection>

                <DetailSection id="pk-future" index={index_of('pk-future')} title="Future Plans">
                    <DetailParagraph>
                        Pokellections is going to be <Highlight>redesigned from the bottom-up</Highlight>. We’re going to revisit the
                        database design, API, and interface of the application to allow it to scale properly. While it was originally
                        coded by hand, <Highlight>agentic workflows</Highlight> will be utilized to speed up the process and practice
                        AI-assisted coding (but all design decisions will be made by hand!). The UI will be a major focus as we shift to
                        a very attractive-looking webpage. As far as technologies go, many of the same ones will be used. Express will
                        still be used for the backend, and React/React-Router will still comprise the frontend.
                        However, <Highlight>Typescript</Highlight> will be used for type safety, and we’re only going to keep essential
                        npm packages to narrow our supply chain attack surface.
                    </DetailParagraph>
                    <DetailParagraph>
                        I’m thinking of simultaneously designing a desktop version of the application with <Highlight>Electron</Highlight> that
                        will allow users to track collections offline, while also letting them sync with the web API to have a cloud
                        copy of their collection or not (which was a concern expressed by some users - the fact that you need an
                        account). Continuous <Highlight>syncing with google sheets</Highlight> (alongside the web API) will connect their
                        collection in Pokellections with the one in Google sheets even more closely if they want to (which they may want
                        to since it will be unavoidable that many users will still use sheets, and they want to interact with them).
                        Furthermore, making certain attractive functions like collection comparison algorithms work on sheets may entice
                        collectors further into using the application.
                    </DetailParagraph>
                    <DetailParagraph>
                        Continuous integration and deployment will also be improved - automated tests and security engineering are both
                        going to be stages of <Highlight>a robust CI/CD pipeline</Highlight>. We also have plans to integrate detailed
                        logging of events like connections and DB operations for security reasons. We could then integrate this with a
                        SIEM solution such as Elastic to detect and simulate cyberattacks. This would be a great stride in becoming a
                        cybersecurity expert.
                    </DetailParagraph>
                    <DetailParagraph>
                        Specific design plans haven’t been made yet. Stay tuned to see what comes next!
                    </DetailParagraph>
                </DetailSection>
            </DetailSections>
        </div>
    )
}
