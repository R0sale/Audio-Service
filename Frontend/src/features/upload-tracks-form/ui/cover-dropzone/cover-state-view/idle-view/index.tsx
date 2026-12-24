import { ImagePlus } from "lucide-react"

interface IdleView {
    inputId: string
}

export const IdleView = ({ inputId }: IdleView) => {
    return (
        <label
            htmlFor={inputId}
            className="group flex size-full cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-white/15 bg-surface-raised p-4 text-center transition-colors hover:border-accent/60 hover:bg-surface-hover"
        >
            <span className="flex size-12 items-center justify-center rounded-full bg-accent/15 transition-transform group-hover:scale-110">
                <ImagePlus className="size-5 text-accent-hover" />
            </span>
            <span className="text-sm font-semibold text-white">
                Add a cover
            </span>
            <span className="text-[11px] leading-tight text-muted">JPG or PNG,<br />square works best</span>
        </label>
    )
}