import { useState } from "react"

// Which projects have a banner, known at build time from the files in public/project-images.
// (The keys are all we need: the lazy importers are never called, so nothing is bundled.)
// Checked up front because a missing image isn't a 404 here: the server answers with the site's HTML,
// so relying on the <img> error alone flashed a broken banner before falling back.
const banner_files = Object.keys(import.meta.glob('/public/project-images/*-banner.png'))
const has_banner_file = (pkey: string) => banner_files.some((f) => f.endsWith(`/${pkey}-banner.png`))

type ProjectImageProps = {
    pkey: string
    alt: string
}

// Below 1000px the page shows `<key>-banner.png` as a full-width banner; from 1000px up, the round `<key>-circular.png`.
// Projects without a banner image fall back to the circular one at every width.
export default function ProjectImage({pkey, alt}:ProjectImageProps) {
    // onError stays as a safety net, e.g. if a banner file is listed but fails to load
    const [no_banner, set_no_banner] = useState(false)
    const banner = has_banner_file(pkey) && !no_banner

    return (
        <div
            className={`
                reveal-item shrink-0 w-[240px] min-[1000px]:w-[320px] xl:w-[380px] aspect-square
                ${banner ? `
                    max-[1000px]:self-stretch max-[1000px]:w-auto max-[1000px]:aspect-auto
                    max-[1000px]:-mx-[24px] xs:max-[1000px]:-mx-[30px]
                ` : ''}
            `}
            data-name="Project Image"
        >
            <picture>
                {banner && <source media="(max-width: 999.98px)" srcSet={`/project-images/${pkey}-banner.png`}/>}
                <img
                    src={`/project-images/${pkey}-circular.png`}
                    alt={alt}
                    // only the banner source can be missing, so a failure here means "use the circular one"
                    onError={() => set_no_banner(true)}
                    // the banner bleeds past the page padding (negative margins above) and keeps its own aspect ratio, so it scales with the view width
                    className={`project-image-glow size-full object-contain ${banner ? 'has-banner max-[1000px]:h-auto' : ''}`}
                />
            </picture>
        </div>
    )
}
