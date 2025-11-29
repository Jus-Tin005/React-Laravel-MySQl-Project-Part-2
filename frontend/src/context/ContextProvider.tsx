import { createContext, useContext, useState,useEffect, ReactNode } from "react";

interface User {
  id?: number;
  name?: string;
  email?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
}

// Create the context with default values
const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  setUser: () => {},
  setToken: () => {},
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    
  const [user, setUser] = useState<User | null>(null);
  const [token, _setToken] = useState<string | null>(localStorage.getItem("ACCESS_TOKEN"));


   // Ensure token is persisted across refreshes
    useEffect(() => {
        if (token) {
            localStorage.setItem("ACCESS_TOKEN", token);
            
        } else {
            localStorage.removeItem("ACCESS_TOKEN");
        }
    }, [token]);
    


  // Function to update token and localStorage
    const setToken = (newToken: string | null) => {
        _setToken(() => {
            if (newToken) {
                localStorage.setItem("ACCESS_TOKEN", newToken);
            } else {
                localStorage.removeItem("ACCESS_TOKEN");
            }
            return newToken;
        });
    };

  return (
    <AuthContext.Provider value={{ user, token, setUser, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for consuming the auth context
export const useAuth = () => useContext(AuthContext);
