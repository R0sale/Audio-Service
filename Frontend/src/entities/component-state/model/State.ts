
export type State<TItem = void> = {status: 'idle'} | {status: 'loading'} | {status: 'error'; message: string} | ([TItem] extends [void] ? {status: 'ready'} : {status: 'ready'; data: TItem})