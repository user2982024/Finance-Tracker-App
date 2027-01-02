import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} from "../../services/auth.service";

import { refreshCsrfToken } from "../../services/csrf.service";

// Create authentication context.
const AuthContext = createContext(null);

// Authentication provider.
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Check the current authenticated user.
  const refreshUser = useCallback(async () => {
    const response = await getCurrentUser();

    const currentUser = response?.data?.user ?? null;

    setUser(currentUser);

    return currentUser;
  }, []);

  // Initialize authentication when the application starts.
  useEffect(() => {
    let isMounted = true;

    const initializeAuth = async () => {
      try {
        // Establish or retrieve the session's CSRF token.
        await refreshCsrfToken();

        try {
          // Check whether an authenticated session exists.
          const response = await getCurrentUser();

          if (isMounted) {
            setUser(response?.data?.user ?? null);
          }
        } catch (error) {
          // A 401 means the user is not authenticated.
          if (error.response?.status !== 401) {
            throw error;
          }

          if (isMounted) {
            setUser(null);
          }
        }
      } catch (error) {
        console.error("Authentication initialization failed:", error);

        if (isMounted) {
          setAuthError(error);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  // Register a new user.
  const register = async (userData) => {
    setAuthError(null);

    const response = await registerUser(userData);

    const registeredUser = response?.data?.user ?? null;

    setUser(registeredUser);

    return response;
  };

  // Log in an existing user.
  const login = async (credentials) => {
    setAuthError(null);

    const response = await loginUser(credentials);

    const authenticatedUser = response?.data?.user ?? null;

    setUser(authenticatedUser);

    return response;
  };

  // Log out the current user.
  const logout = async () => {
    const response = await logoutUser();

    setUser(null);
    setAuthError(null);

    return response;
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: Boolean(user),
    authError,
    register,
    login,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for accessing authentication context.
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
};
