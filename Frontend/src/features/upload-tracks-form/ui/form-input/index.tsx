
interface FormInputProps {
    item: string
    name: string
    isRequired: boolean
    value: string | number | readonly string[] | undefined
    placeholder: string
    onChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement> | undefined
}

export const FormInput = ({ item, name, isRequired, value, placeholder, onChange }: FormInputProps) => {
    return (
        <>
            <label htmlFor={item} className="text-sm font-medium text-zinc-200">
                {name} <span className="text-accent-hover">{isRequired ? '*' : '(optional)'}</span>
            </label>
            <input
                id={item}
                name={item}
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="rounded-md border border-white/10 bg-surface-raised px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-accent focus:outline-none"
            />
        </>
    )
}