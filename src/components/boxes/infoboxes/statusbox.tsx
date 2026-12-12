import InfoBox from "../infobox"
import StatusIndicator from "./statusindicator"

type StatusBoxProps = {
    ongoing: boolean
    label: string
}

export default function StatusBox({ongoing=false, label='Status'}:Partial<StatusBoxProps>) {
    return (
        <InfoBox label={label}>
            <StatusIndicator ongoing={ongoing}/>
        </InfoBox>
    )
}
