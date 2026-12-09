import React, { createContext, useContext, useEffect, useState } from 'react'
import { authDataContext } from './AuthContext'
import axios from 'axios'
import { toast } from "react-hot-toast"

export const userDataContext = createContext()

function UserContext({ children }) {

  const [userData, setUserData] = useState(null)
  const { serverUrl } = useContext(authDataContext)

  // 🔥 GET CURRENT USER (SAFE)
  const getCurrentUser = async () => {
    try {
      const result = await axios.get(
        serverUrl + "/api/user/getcurrentuser",
        { withCredentials: true }
      );

      setUserData(result.data);
      return result.data;

    } catch (error) {
      // Ignore normal guest user status (400 or 401 means not logged in)
      const status = error.response?.status;
      if (status === 401) {
        localStorage.removeItem("token");
      }
      if (status !== 401 && status !== 400) {
        console.log("GetUser Error:", error);
        toast.error(`Profile Load Error: ${error.response?.data?.message || error.message} (Status: ${status || 'Network'})`);
      }
      setUserData(null);
      return null;
    }
  };

  // 🔥 LOGOUT
  const logout = async () => {
    try {
      await axios.get(serverUrl + "/api/auth/logout");
    } catch (error) {
      console.log("Logout Error:", error);
    } finally {
      localStorage.removeItem("token");
      setUserData(null);
    }
  };

  // 🔥 INITIAL LOAD
  useEffect(() => {
    getCurrentUser();
  }, []);

  const value = {
    userData,
    setUserData,
    getCurrentUser,
    logout
  };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
