import type { UploadTrack } from "@/features/upload-tracks-form/model/UploadTrack"
import { formatTime } from "@/shared/lib"
import { CircleCheck, Music } from "lucide-react"

interface ReadyStateProps {
    track: UploadTrack
}

export const ReadyState = ({ track }: ReadyStateProps) => {
    return (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-xl border-2 border-emerald-500/30 bg-emerald-500/5 px-6 py-12 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-emerald-500/15">
                <CircleCheck className="size-6 text-emerald-400" />
            </span>

            <div className="flex w-full max-w-md items-center gap-3 rounded-lg border border-white/10 bg-surface-raised px-4 py-3 text-left">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent/15">
                    <Music className="size-5 text-accent-hover" />
                </span>
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{track.title}</p>
                    <p className="text-xs text-muted">{formatTime(track.durationInSeconds)}</p>
                </div>
                <label
                    htmlFor="audio-file"
                    className="shrink-0 cursor-pointer rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-surface-hover hover:text-white"
                >
                    Replace
                </label>
                <input id="audio-file" type="file" accept="audio/*" className="sr-only" />
            </div>

            <span className="text-xs text-muted">Track is ready. Fill in the details and click Upload.</span>
        </div>
    )
}