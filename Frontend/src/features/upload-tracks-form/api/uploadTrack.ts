import type { UploadTrack } from "../model/UploadTrack";
import type { UploadResult } from "../model/UploadResult";


export const uploadTrack = async (track: UploadTrack, accessToken: string) : Promise<UploadResult> => {
    const response = await fetch(import.meta.env.VITE_AUDIO_SERVICE_API_URL + '/tracks', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(track)
    })

    if (!response.ok) {
        throw new Error('Failed to upload track')
    }

    const result: UploadResult = await response.json()
    
    return result
}