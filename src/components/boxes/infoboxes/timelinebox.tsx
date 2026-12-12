import Typography from "../../common/typography/typography"
import InfoBox from "../infobox"
import StatusIndicator from "./statusindicator"

type TimelineBoxProps = {
    start_date: string //ISO date string
    end_date: string //ISO date string, or "present"
    label: string
}

function format_date(date:string|undefined) {
    if (!date) return '—'
    if (date === 'present') return 'Present'
    return new Date(date).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'})
}

export default function TimelineBox({start_date, end_date, label='Project Timeline'}:Partial<TimelineBoxProps>) {
    return (
        <InfoBox label={label}>
            {/* label / value rows: "Sep 15, 2023" is too wide to sit side by side with the end date in the narrow box. Status is derived from end_date. */}
            <dl className="grid grid-cols-[auto_auto] items-baseline gap-x-[16px] gap-y-[4px] text-start">
                <dt><Typography type='body3' color='white' classes="opacity-60">Start</Typography></dt>
                <dd><Typography type='body2' color='white'>{format_date(start_date)}</Typography></dd>
                <dt><Typography type='body3' color='white' classes="opacity-60">End</Typography></dt>
                <dd><Typography type='body2' color='white'>{format_date(end_date)}</Typography></dd>
                <dt><Typography type='body3' color='white' classes="opacity-60">Status</Typography></dt>
                <dd><StatusIndicator ongoing={end_date === 'present'}/></dd>
            </dl>
        </InfoBox>
    )
}
