import type { ChangeTrackStatusToReadyRequest } from "../model/ChangeTrackStatusToReadyRequest"


export const changeTrackStatusToReady = async (trackId: string, coverBlobName: string | null, audioBlobName: string, accessToken: string) => {
    var requestBody = {
        audioBlobName, coverBlobName
    } as ChangeTrackStatusToReadyRequest

    const response = await fetch(import.meta.env.VITE_AUDIO_SERVICE_API_URL + `/tracks/${trackId}/status`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
    })

    return response.ok
}