import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  User, 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  UserCredential,
  setPersistence,
  browserSessionPersistence,
  inMemoryPersistence
} from 'firebase/auth';
import { auth } from '../firebase/config';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<User>;
  signOut: () => Promise<void>;
  error: string | null;
  useLocalAuth: boolean;
  setUseLocalAuth: (value: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [useLocalAuth, setUseLocalAuth] = useState(false);

  // Sign in with email and password
  const signIn = async (email: string, password: string): Promise<User> => {
    try {
      setError(null);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      // Update the currentUser state with the authenticated user
      setCurrentUser(userCredential.user);
      return userCredential.user;
    } catch (err: any) {
      setError(err.message || 'Login failed');
      throw err;
    }
  };

  // Sign out
  const signOut = async (): Promise<void> => {
    try {
      setError(null);
      await firebaseSignOut(auth);
      // Explicitly clear the currentUser state
      setCurrentUser(null);
    } catch (err: any) {
      setError(err.message || 'Sign out failed');
      throw err;
    }
  };

  // Disable persistence to require login every time
  useEffect(() => {
    const setupAuth = async () => {
      try {
        // Set auth to use inMemoryPersistence (no persistence)
        if (!useLocalAuth) {
          await setPersistence(auth, inMemoryPersistence);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error setting auth persistence:', error);
        setLoading(false);
      }
    };
    
    setupAuth();
    
    // Clear any existing user on component mount
    setCurrentUser(null);
    
    // We're not using onAuthStateChanged because we want to require login every time
    // This effectively disables the automatic session persistence
  }, [useLocalAuth]);

  const value = {
    currentUser,
    loading,
    signIn,
    signOut,
    error,
    useLocalAuth,
    setUseLocalAuth
  };

  // Clear user data from localStorage on component mount
  useEffect(() => {
    // Remove Firebase auth data from localStorage
    const clearFirebaseAuth = () => {
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith('firebase:') || key.includes('firebaseLocalStorage'))) {
          keysToRemove.push(key);
        }
      }
      
      keysToRemove.forEach(key => localStorage.removeItem(key));
      
      // Also clear session storage
      sessionStorage.clear();
    };
    
    // Clear auth data on mount
    clearFirebaseAuth();
    
    // Add event listener for page unload/refresh
    const handleBeforeUnload = () => {
      // Sign out user when page is refreshed or closed
      setCurrentUser(null);
      clearFirebaseAuth();
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    
    // Cleanup function
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);
  
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
