import type { State } from "@/entities/component-state"
import { UploadTracksForm } from "@/features/upload-tracks-form"
import type { Dispatch, SetStateAction } from "react"
import { ReadyView } from "./ready-view"
import { ErrorView } from "./error-view"

interface UploadStateViewProps {
    state: State
    setState: Dispatch<SetStateAction<State>>
}

export const UploadStateView = ({state, setState}: UploadStateViewProps) => {
    switch (state.status) {
        case 'idle':
            return <UploadTracksForm setState={setState} />
        case 'ready':
            return <ReadyView setState={setState} />
        case 'error':
            return <ErrorView message={state.message} setState={setState} />
    }
}
