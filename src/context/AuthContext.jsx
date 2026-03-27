import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('vision_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('vision_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('vision_user');
    }
  }, [currentUser]);

  const login = (email) => {
    // Basic mock login - just takes email
    const user = { name: email.split('@')[0], email };
    setCurrentUser(user);
    return true;
  };

  const signup = (name, email) => {
    const user = { name, email };
    setCurrentUser(user);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
