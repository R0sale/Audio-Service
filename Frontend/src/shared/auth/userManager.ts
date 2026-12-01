import { User, UserManager } from "oidc-client-ts";

export const onSigninCallback = (_user: User | void): void => {
    window.history.replaceState(
        {},
        document.title,
        window.location.pathname
    )
}

const oidcConfig = {
    authority: "http://localhost:8082/realms/audio-realm",
    client_id: "audio-client",
    redirect_uri: "http://localhost:5173",
    post_logout_redirect_uri: "http://localhost:5173",
}

export const userManager = new UserManager({ ...oidcConfig });