import { CircleAlert } from "lucide-react"


interface ErrorViewProps {
    inputId: string
    message: string
}

export const ErrorView = ({ inputId, message }: ErrorViewProps) => {
    return (
        <div
            role="alert"
            className="flex size-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-red-500/40 bg-red-500/5 p-4 text-center"
        >
            <span className="flex size-10 items-center justify-center rounded-full bg-red-500/15">
                <CircleAlert className="size-5 text-red-400" />
            </span>
            <span className="text-xs font-semibold text-white">Couldn't use this image</span>
            <span className="line-clamp-2 text-[11px] leading-tight text-red-300/80">{message}</span>
            <label
                htmlFor={inputId}
                className="mt-1 cursor-pointer rounded-full bg-accent px-4 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-accent-hover"
            >
                Try another
            </label>
        </div>
    )
}