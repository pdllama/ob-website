import Typography from "../../common/typography/typography"

/** Dot + "Ongoing" (accent, pulsing) or "Completed" (purple). Used inside TimelineBox, or on its own via StatusBox. */
export default function StatusIndicator({ongoing=false}:{ongoing?: boolean}) {
    return (
        <div className="flex flex-row items-center gap-[10px]">
            <span aria-hidden className="relative flex size-[12px] shrink-0">
                {ongoing && <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 animate-ping motion-reduce:animate-none"/>}
                <span className={`relative inline-flex size-[12px] rounded-full ${ongoing ? 'bg-accent' : 'bg-tertiary'}`}/>
            </span>
            <Typography type='body2' color={ongoing ? 'accent' : 'tertiary'}>{ongoing ? 'Ongoing' : 'Completed'}</Typography>
        </div>
    )
}
