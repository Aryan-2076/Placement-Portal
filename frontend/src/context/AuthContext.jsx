import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// create context to share auth data
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // store logged-in user
  const [token, setToken] = useState(localStorage.getItem('token') || null); // get token from localStorage
  const [loading, setLoading] = useState(true); // loading state while checking user

  // set base URL for API
  axios.defaults.baseURL = import.meta.env.VITE_API_URL || '/api';

  // if token exists → attach it to every request
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setLoading(false); // no token → stop loading
        return;
      }
      try {
        const res = await axios.get('/auth/profile'); // get user from backend
        // Axios because it handles api effeciently and automatically handles json data,better error handling then fetch
        setUser(res.data); // save user
      } catch (err) {
        console.error(err);
        logout(); // if error → logout
      }
      setLoading(false); // done loading
    };
    loadUser();
  }, [token]);

  const login = async (email, password) => {
    const res = await axios.post('/auth/login', { email, password }); // send login request
    setToken(res.data.token); // save token in state
    localStorage.setItem('token', res.data.token); // save token in localStorage
    axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`; // set header
    setUser(res.data.user); // save user
  };

  const logout = () => {
    setToken(null); // remove token
    setUser(null); // remove user
    localStorage.removeItem('token'); // clear localStorage
    delete axios.defaults.headers.common['Authorization']; // remove header
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}> {/* provide data globally */}
      {!loading && children} {/* show app only after loading */}
    </AuthContext.Provider>
  );
};
