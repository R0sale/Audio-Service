import { LoaderCircle } from "lucide-react"


export const LoadingState = () => {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-accent/40 bg-surface px-6 py-12 text-center"
        >
            <span className="relative flex size-14 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/20" />
                <span className="relative flex size-14 items-center justify-center rounded-full bg-accent/15">
                    <LoaderCircle className="size-6 animate-spin text-accent-hover" />
                </span>
            </span>
            <span className="text-sm font-semibold text-white">Reading your track…</span>
            <span className="text-xs text-muted">Getting the duration and metadata</span>
        </div>
    )
}