import Button from "./button"

export default function FilterButton({label, active, onClick}:{label:string, active:boolean, onClick:() => void}) {
    return (
        <Button
            data_name={`${label} Filter`}
            bg_color={active ? 'tertiary' : null}
            color='white'
            hover_color='accent'
            size='xs'
            y_padding='py-[0.5rem]'
            x_padding='px-[1rem]'
            pressed={active}
            onClick={onClick}
        >
            {label}
        </Button>
    )
}