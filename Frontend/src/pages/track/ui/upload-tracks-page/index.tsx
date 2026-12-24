import type { State } from "@/entities/component-state/model/State"
import { useState } from "react"
import { UploadStateView } from "./upload-state-view"

export const UploadTracksPage = () => {
    const [state, setState] = useState<State>({ status: 'idle' })

    return (
        <>
            <header className="bg-linear-to-b from-accent/60 via-accent/25 to-surface-raised px-6 pt-20 pb-8 md:rounded-t-lg">
                <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-md sm:text-5xl">
                    Upload a track
                </h1>
                <p className="mt-3 max-w-xl text-sm text-zinc-200/80 sm:text-base">
                    Add an audio file, a cover and the track details.
                </p>
            </header>

            <div className="bg-surface-raised px-3 pb-12 sm:px-6 md:rounded-b-lg">
                <UploadStateView state={state} setState={setState} />
            </div>
        </>
    )
}
