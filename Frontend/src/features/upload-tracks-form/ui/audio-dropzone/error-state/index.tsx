import { CircleAlert } from "lucide-react"


export const ErrorState = () => {
    return (
        <div
                role="alert"
                className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-red-500/40 bg-red-500/5 px-6 py-12 text-center"
            >
                <span className="flex size-14 items-center justify-center rounded-full bg-red-500/15">
                    <CircleAlert className="size-6 text-red-400" />
                </span>
                <span className="text-sm font-semibold text-white">We couldn't read this file</span>
                <span className="max-w-sm text-xs text-red-300/80">Couldn't retrieve metadata from the media</span>
                <label
                    htmlFor="audio-file"
                    className="mt-1 cursor-pointer rounded-full bg-accent px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                    Try another file
                </label>
            </div>
    )
}