import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './app/routing'
import { AuthProvider } from 'react-oidc-context'
import { onSigninCallback, userManager } from './shared/auth'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')!).render(
    <AuthProvider userManager={userManager} onSigninCallback={onSigninCallback}>
        <RouterProvider router={router} />
        <ToastContainer position="bottom-right" theme="dark" autoClose={4000} newestOnTop limit={4} />
    </AuthProvider>
)
