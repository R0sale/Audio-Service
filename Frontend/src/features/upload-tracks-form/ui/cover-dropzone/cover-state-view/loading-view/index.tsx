import { LoaderCircle } from "lucide-react"


export const LoadingView = () => {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex size-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-accent/40 bg-surface-raised p-4 text-center"
        >
            <span className="relative flex size-12 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/20" />
                <span className="relative flex size-12 items-center justify-center rounded-full bg-accent/15">
                    <LoaderCircle className="size-5 animate-spin text-accent-hover" />
                </span>
            </span>
            <span className="text-xs font-semibold text-white">Loading cover…</span>
        </div>
    )
}