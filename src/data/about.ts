// Content for the /about page (src/routes/about/about.tsx).

/** The words in the page's headline, each shown with a trailing period. */
export const about_headline: string[] = ['Programmer', 'Artist', 'Wanderer']

/** Profile photo, served from /public. */
export const profile_image = '/profile.png'

/** The "About Me" text, one string per paragraph. */
export const about_paragraphs: string[] = [
    'I’m Omar - a Software Developer and aspiring Cybersecurity Specialist currently based in Ottawa, Ontario. I’m fascinated by cybersecurity and the adversarial position that security experts are placed in within the field. I’m motivated to implement powerful and impenetrable systems to secure software. Aside from security, I have good experience in frontend design and software development.',
    'When you don’t find me programming, I’ll probably be delving into fictional worlds. As an avid artist, I’m learning to draw in my free time, I tend to over-analyze media, and I’ll probably make a video game at one point. I’m a wanderer at heart - drifting from one personal venture to the next.',
]

export type AboutLink = {
    name: string        // e.g. "LinkedIn"
    handle: string      // short text under the name
    href: string
    icon: 'linkedin'    // add more icons in routes/about/linkicon.tsx
}

/** The "My Links" section. */
export const about_links: AboutLink[] = [
    {name: 'LinkedIn', handle: 'Omar Bille', href: 'https://www.linkedin.com/in/omar-bille-828429429/', icon: 'linkedin'},
]
