import React from 'react'
import { createContext } from 'react'
import axios from "axios";   // ✅ add this

export const authDataContext = createContext()

// Register axios defaults and auth header interceptor once at module scope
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

function AuthContext({ children }) {

    let serverUrl = import.meta.env.VITE_BACKEND_URL || "https://onecart-icyp.onrender.com";

    let value = {
        serverUrl
    }

    return (
        <authDataContext.Provider value={value}>
            {children}
        </authDataContext.Provider>
    )
}

export default AuthContext
