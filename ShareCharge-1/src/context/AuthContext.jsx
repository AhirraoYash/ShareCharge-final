// ✅ No need to import useNavigate
import { createContext, useContext, useEffect, useState } from "react";
import { checkSession, logout } from "../auth/user";
import { login } from "../auth/user";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const verifySession = async () => {
    const status = await checkSession();
    setIsLoggedIn(status);
  };

  useEffect(() => {
    verifySession();
  }, []);

  const handleLogout = async () => {
    await logout();
    console.log("✅ Logged out from AuthContext");
    setIsLoggedIn(false);
    // ❌ Don't call navigate here
  };


  //Login handler
  // const handleLogin = async (userData) => {
  //   await login(userData);         // API call
  //   setIsLoggedIn(true);           // Set global login state
  // };


  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, verifySession, handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => useContext(AuthContext);
