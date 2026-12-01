import { useAuth } from "react-oidc-context"


export const AuthButton = () => {
    const auth = useAuth()

    if (!auth.isAuthenticated)
    {
        return (
            <button
                type="button"
                onClick={() => auth.signinRedirect()}
                disabled={auth.isLoading}
                className="shrink-0 cursor-pointer rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-default disabled:opacity-50">
                Log in
            </button>
        )
    }
    else
    {
        return (
           <button
                type="button"
                onClick={() => auth.signoutRedirect()}
                disabled={auth.isLoading}
                className="shrink-0 cursor-pointer rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-default disabled:opacity-50">
                Log out
            </button>
        )
    }
}