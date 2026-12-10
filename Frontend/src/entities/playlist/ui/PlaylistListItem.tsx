import { NavLink } from "react-router"
import type { Playlist } from "../model/types"
import { AudioLines, Music } from "lucide-react"


interface PlaylistListItemProps {
    playlist: Playlist
    isCurrent: boolean
    isPlaying: boolean
}

export const PlaylistListItem = ({ playlist, isCurrent, isPlaying }: PlaylistListItemProps) => {
    return (
        <li key={playlist.id}>
            <NavLink
            to={`/playlist/${playlist.id}`}
            className={({ isActive }) =>
                `group flex items-center gap-2 rounded-md px-2 py-2 transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-accent ${isActive ? 'bg-surface-hover' : ''}`
            }
            >
                {playlist.coverUrl ? (
                    <img src={playlist.coverUrl} alt="" className="size-10 shrink-0 rounded object-cover shadow-md" />
                ) : (
                    <div className="flex size-10 shrink-0 items-center justify-center rounded bg-surface-hover text-muted shadow-md transition-colors group-hover:text-white">
                    <Music className="size-5" />
                    </div>
                )}
                <div className="flex min-w-0 flex-1 flex-col">
                    <span className={`truncate text-sm font-medium ${isCurrent ? 'text-accent' : 'text-white'}`}>
                    {playlist.title}
                    </span>
                    <span className="truncate text-xs text-muted">
                    Playlist · {playlist.tracks.length} {playlist.tracks.length === 1 ? 'track' : 'tracks'}
                    </span>
                </div>
                {isCurrent && isPlaying && <AudioLines className="size-4 shrink-0 text-accent" aria-label="Now playing" />}
            </NavLink>
        </li>
    )
}