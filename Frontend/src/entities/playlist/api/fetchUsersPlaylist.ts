import { playlistSchema } from "../model/types";
import z from "zod";

export const fetchUsersPlaylist = async (accessToken: string, signal?: AbortSignal) => {
    const response = await fetch(import.meta.env.VITE_AUDIO_SERVICE_API_URL + '/playlists/user', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${accessToken}`
        },
        signal: signal
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch user playlists: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return z.array(playlistSchema).parse(data);
}