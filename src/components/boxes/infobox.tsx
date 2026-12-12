import BoxLabel from "./boxlabel"
import type { InfoBoxProps } from "./boxprops"
import "./boxes.css"

export default function InfoBox({label='', children, classes=''}:Partial<InfoBoxProps>) {
    return (
        <div
            className={`
                info-box flex flex-col gap-[12px] rounded-[12px] p-[16px] h-full
                items-center text-center min-[1000px]:items-start min-[1000px]:text-start
                ${classes}
            `}
            data-name={`${label} Box`}
        >
            <BoxLabel>{label}</BoxLabel>
            <div className="info-box-body flex flex-col w-full items-center min-[1000px]:items-start">
                {children}
            </div>
        </div>
    )
}
