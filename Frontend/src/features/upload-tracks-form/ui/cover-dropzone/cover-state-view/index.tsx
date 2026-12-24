import type { LocalUploadingState } from "@/features/upload-tracks-form/model/LocalUploadingState"
import { ErrorView } from "./error-view"
import { ReadyView } from "./ready-view"
import { LoadingView } from "./loading-view"
import { IdleView } from "./idle-view"



interface CoverStateViewProps {
    coverState: LocalUploadingState
    coverImage: string | undefined
    inputId: string
}

export const CoverStateView = ({ coverState, coverImage, inputId }: CoverStateViewProps) => {
    switch (coverState.kind) {
        case 'idle':
            return <IdleView inputId={inputId} />

        case 'loading':
            return <LoadingView />

        case 'ready':
            return <ReadyView inputId={inputId} coverImage={coverImage} />

        case 'error':
            return <ErrorView inputId={inputId} message={coverState.message} />
    }
}