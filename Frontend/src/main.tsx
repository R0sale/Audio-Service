import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './app/routing'
import { AuthProvider } from 'react-oidc-context'
import { onSigninCallback, userManager } from './shared/auth'

createRoot(document.getElementById('root')!).render(
    <AuthProvider userManager={userManager} onSigninCallback={onSigninCallback}>
        <RouterProvider router={router} />
    </AuthProvider>
)
