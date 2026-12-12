import type { AboutLink } from "@data/about"
import LinkIcon from "./linkicon"

/** A whole-card link: icon tile, name and handle, and an arrow that nudges out on hover. Opens in a new tab. */
export default function LinkCard({link}:{link: AboutLink}) {
    return (
        <li className="w-full">
            <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-card group flex flex-row items-center gap-[16px] xs:gap-[20px] rounded-[12px] p-[16px] xs:p-[20px] w-full text-start"
                data-name={`${link.name} Link`}
            >
                <span className="link-card-icon flex items-center justify-center shrink-0 rounded-[10px] size-[52px] xs:size-[60px] p-[12px] xs:p-[14px]">
                    <LinkIcon icon={link.icon}/>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0 grow">
                    <span className="link-card-name text-white text-[20px] xs:text-[22px]">{link.name}</span>
                    <span className="link-card-handle text-[14px] xs:text-[16px] truncate">{link.handle}</span>
                </span>
                <span className="link-card-arrow text-[22px] shrink-0" aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
            </a>
        </li>
    )
}
