import { AudioLines, CircleAlert, House, Library, RotateCw, Search, TrainTrack, type LucideIcon } from 'lucide-react'
import { AuthButton } from '@/features/auth-button'
import { usePlayerStore } from '@/entities/player'
import { fetchUsersPlaylist, PlaylistListItem, type Playlist } from '@/entities/playlist';
import { NavLink } from 'react-router';
import { useAuth } from 'react-oidc-context';
import { useEffect, useState } from 'react';

type NavItem = { label: string; visible: boolean; path: string; icon: LucideIcon; active?: boolean }

const navItems: NavItem[] = [
  { label: 'Home', visible: true, path: '/', icon: House, active: true },
  { label: 'Search', visible: true, path: '/', icon: Search },
  { label: 'Your Library', visible: true, path: '/', icon: Library },
  { label: 'Upload Track', visible: true, path: '/tracks', icon: TrainTrack}
]

type SidebarProps = {
  className?: string
}

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; data: Playlist[] }
  
export function Sidebar({ className = '' }: SidebarProps) {
  const queueId = usePlayerStore((state) => state.queueId)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const auth = useAuth()
  const [state, setState] = useState<State>({status: 'loading'})
  const [counter, setCounter] = useState<number>(0)

  const triggerPlaylistsReload = () => {
    setState({ status: 'loading' })
    setCounter(prev => prev + 1)
  }

  useEffect(() => {
    if (auth.isAuthenticated) {
      const abort = new AbortController()

      const fetchPlaylists = async () => {
        const token = auth.user?.access_token

        if (token == null)
          throw new Error("The access token is null, even though the user is authenticated")

        const playlistsData = await fetchUsersPlaylist(token, abort.signal)
        setState({ status: 'ready', data: playlistsData })
      }

      fetchPlaylists().catch((error: Error) => {
        if (error.name === "AbortError")
          return

        setState({status: 'error' })
        console.error(error)
      })

      return () => abort.abort()
    }
  }, [auth.isAuthenticated, auth.user?.access_token, counter])

  return (
    <aside className={`flex min-h-0 flex-col gap-2 bg-black p-2 ${className}`}>
      <div className="rounded-lg bg-surface-raised p-4">
        <div className="mb-6 flex items-center gap-2 px-2 text-lg font-bold text-white">
          <AudioLines className="size-6 text-accent" />
          Audio Service
        </div>
        <nav aria-label="Main">
          <ul className="space-y-1">
            {navItems.map(({ label, icon: Icon, active, path }) => (
              <li key={label}>
                <NavLink
                  to={path}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-4 rounded-md px-2 py-2 font-semibold transition hover:text-white ${active ? 'text-white' : 'text-muted'}`}
                >
                  <Icon className="size-5" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto rounded-lg bg-surface-raised p-4">
        <h2 className="mb-3 px-2 text-sm font-semibold tracking-wide text-muted uppercase">Playlists</h2>
        {!auth.isAuthenticated ? (
          <div className="flex flex-col items-start gap-3 rounded-md bg-surface-hover/40 px-4 py-5">
            <p className="text-sm font-semibold text-white">Your playlists live here</p>
            <p className="text-sm text-muted">Log in to see and create your playlists.</p>
            <AuthButton />
          </div>
        ) : state.status === 'error' ? (
          <div className="flex flex-col items-start gap-3 rounded-md border border-red-500/20 bg-red-500/5 px-4 py-5">
            <div className="flex items-center gap-2">
              <CircleAlert className="size-4 shrink-0 text-red-400" aria-hidden="true" />
              <p className="text-sm font-semibold text-white">Something went wrong</p>
            </div>
            <p className="text-sm text-muted">Try to fetch your playlists?</p>
            <button onClick={triggerPlaylistsReload} type='button' className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <RotateCw className="size-3.5" aria-hidden="true" />
              Reload
            </button>
          </div>
        ) : state.status === 'ready' ? (
          state.data.length === 0 ? (
          <div className="flex flex-col items-start gap-2 rounded-md bg-surface-hover/40 px-4 py-5">
            <p className="text-sm font-semibold text-white">No playlists yet</p>
            <p className="text-sm text-muted">Playlists you create will show up here.</p>
          </div>
        ) : (
          <ul className="space-y-0.5">
            {state.data.map((playlist) => {
              const isCurrent = queueId === playlist.id
              return (
                <PlaylistListItem key={playlist.id} playlist={playlist} isCurrent={isCurrent} isPlaying={isPlaying} />
              )
            })}
          </ul>
        )) : (
          <div role="status" className="flex flex-col items-center justify-center gap-3 py-10">
            <div className="size-8 animate-spin rounded-full border-[3px] border-white/10 border-t-accent" aria-hidden="true" />
            <p className="text-sm text-muted">Loading your playlists…</p>
          </div>
        )}
      </div>
    </aside>
  )
}
