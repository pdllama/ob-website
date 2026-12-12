import type { InfoBoxAreaProps } from "./boxprops"
import "./boxes.css"

export default function InfoBoxArea({data_name='Info Box Area', children, sticky=false, grid_classes=''}:Partial<InfoBoxAreaProps>) {
    return (
        <section
            className={`
                info-box-area relative w-full z-10 py-[20px] xl:px-[64px] xs:px-[30px] px-[24px]
                ${sticky ? 'min-[1000px]:sticky min-[1000px]:top-0' : ''}
            `}
            data-name={data_name}
        >
            <div aria-hidden className="info-box-area-dash dash-top"/>
            <div aria-hidden className="info-box-area-dash dash-bottom"/>

            <div className={`grid grid-cols-1 gap-[16px] max-w-[1400px] mx-auto ${grid_classes}`}>
                {children}
            </div>
        </section>
    )
}
