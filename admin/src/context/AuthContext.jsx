import React, { createContext } from 'react'
import axios from 'axios'

export const authDataContext = createContext()

axios.defaults.withCredentials = true;
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

function AuthContext({children}) {
    let serverUrl = import.meta.env.VITE_BACKEND_URL || "https://onecart-icyp.onrender.com";

    let value = {
      serverUrl
    }
  return (
    <div>
        <authDataContext.Provider value={value}>
            {children}
        </authDataContext.Provider>
      
    </div>
  )
}

export default AuthContext
