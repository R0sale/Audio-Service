import { Upload } from "lucide-react"
import { uploadTrack } from "../api/uploadTrack"
import { useState, type Dispatch, type SetStateAction } from "react"
import { useAuth } from "react-oidc-context"
import type { State } from "@/entities/component-state"
import type { UploadTrack } from "@/features/upload-tracks-form/model/UploadTrack"
import { uploadToBlobStorage } from "../api/uploadToBlobStorage"
import { UploadScheme } from "../model/UploadScheme"
import { changeTrackStatusToReady } from "../api/changeTrackStatusToReady"
import { AudioDropzone } from "./audio-dropzone"
import { CoverDropzone } from "./cover-dropzone"
import { FormInput } from "./form-input"
import { toast } from "react-toastify"

interface UploadTracksFormProps {
    setState: Dispatch<SetStateAction<State>>
}

export const UploadTracksForm = ({ setState }: UploadTracksFormProps) => {
    const [track, setTrack] = useState<UploadTrack>({
        title: '',
        artist: '',
        album: null,
        durationInSeconds: 0,
        hasCover: false,
    })

    const [audioFile, setAudioFile] = useState<File | null>(null)
    const [coverFile, setCoverFile] = useState<File | null>(null)
    const auth = useAuth()

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!audioFile) {
            setState({status: 'error', message: 'Audio file is not in place'})
            return
        }

        try
        {
            if (!auth.isAuthenticated) {
                setState({status: 'error', message: 'User is not authenticated'})
                return
            }

            const token = auth.user?.access_token

            if (!token) {
                setState({status: 'error', message: 'Couldn\'t authenticate the user. Try to log in once again.' });
                return
            }

            const hasCover = coverFile != null
            const request = { ...track, album: track.album?.trim() || null, hasCover: hasCover }

            const parsedData = UploadScheme.safeParse(request)

            if (!parsedData.success) {
                for (const issue of parsedData.error.issues) {
                    toast.error(issue.message, { toastId: issue.path.join('.') })
                }
                return
            }

            const result = await uploadTrack(request, token)

            if (result.uploadAudioUrl == null) {
                setState({status: 'error', message: 'Couldn\'t find the upload url for audio.'})
                return
            }

            if (coverFile != null && result.uploadCoverUrl != null && result.coverUrlBlobName != null) {
                await uploadToBlobStorage(coverFile, result.uploadCoverUrl)
            }

            await uploadToBlobStorage(audioFile!, result.uploadAudioUrl)
            await changeTrackStatusToReady(result.trackId, result.coverUrlBlobName, result.audioUrlBlobName, token)

            setState({status: "ready"})
        }
        catch (error) {
            setState({status: 'error', message: 'An unexpected error occured.'})
        }
    }

    return (
        <form onSubmit={onSubmit} className="mx-auto flex max-w-4xl flex-col gap-6">
                    <AudioDropzone track={track} setTrack={setTrack} setAudioFile={setAudioFile} />

                    <div className="grid gap-6 rounded-xl border border-white/10 bg-surface p-6 md:grid-cols-[200px_minmax(0,1fr)]">
                        <CoverDropzone setCoverFile={setCoverFile}/>

                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <FormInput 
                                    item="title"
                                    name="Title"
                                    placeholder="Title name" 
                                    isRequired={true} 
                                    value={track.title} 
                                    onChange={(e) => setTrack(prevTrack => ({ ...prevTrack, title: e.target.value }))}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <FormInput 
                                    item="artist"
                                    name="Artist"
                                    placeholder="Artist name" 
                                    isRequired={true} 
                                    value={track.artist} 
                                    onChange={(e) => setTrack(prevTrack => ({ ...prevTrack, artist: e.target.value }))}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <FormInput 
                                    item="album"
                                    name="Album"
                                    placeholder="Album name" 
                                    isRequired={false} 
                                    value={track.album ?? ''} 
                                    onChange={(e) => setTrack(prevTrack => ({ ...prevTrack, album: e.target.value }))}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <button
                            type="reset"
                            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:bg-surface-hover hover:text-white"
                        >
                            Clear
                        </button>
                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                        >
                            <Upload className="size-4" />
                            Upload track
                        </button>
                    </div>
                </form>
    )
}