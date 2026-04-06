import { ref, onMounted } from 'vue';
import { UserManager, WebStorageStateStore } from 'oidc-client-ts';

const oidcConfig = {
  authority: "https://keycloak.satnetcom.my.id/realms/snc-test",
  client_id: "minedispatch-web",
  redirect_uri: "http://localhost:5173",
  post_logout_redirect_uri: "http://localhost:5173",
  response_type: "code",
  scope: "openid profile email",
  userStore: new WebStorageStateStore({ store: window.sessionStorage }),
};

const userManager = new UserManager(oidcConfig);

// Reactive state
const isAuthenticated = ref(false);
const isLoading = ref(true);
const user = ref(null);
const error = ref(null);

export function useAuth() {
  const initAuth = async () => {
    isLoading.value = true;
    try {
      // Check if redirect callback
      if (window.location.search.includes("code=") || window.location.hash.includes("id_token=")) {
        await userManager.signinCallback();
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      
      const currentUser = await userManager.getUser();
      if (currentUser && !currentUser.expired) {
        user.value = currentUser;
        isAuthenticated.value = true;
      }
    } catch (err) {
      console.error("Auth error:", err);
      error.value = err;
    } finally {
      isLoading.value = false;
    }
  };

  const login = () => {
    userManager.signinRedirect();
  };

  const logout = () => {
    userManager.signoutRedirect();
  };

  return {
    isAuthenticated,
    isLoading,
    user,
    error,
    login,
    logout,
    initAuth,
  };
}
