import Typography from "../common/typography/typography"
import type { BoxLabelProps } from "./boxprops"

export default function BoxLabel({children}:BoxLabelProps) {
    return (
        <Typography type='body3' color='white' classes="opacity-70 uppercase tracking-[0.12em]">
            {children}
        </Typography>
    )
}
