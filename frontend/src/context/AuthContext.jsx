import React from 'react'
import { createContext } from 'react'
import axios from "axios";   // ✅ add this

export const authDataContext = createContext()

function AuthContext({ children }) {

    let serverUrl = import.meta.env.VITE_BACKEND_URL || "https://onecart-icyp.onrender.com";

    // 🔥 IMPORTANT FIX
    axios.defaults.withCredentials = true;

    axios.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("token");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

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
