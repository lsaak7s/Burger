/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext({});

export const UserProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState({});

  const putUserData = (userInfo) => {
    setUserInfo(userInfo);

    localStorage.setItem('burger:userData', JSON.stringify(userInfo));
  };

  const logout = () => {
    setUserInfo(userInfo);

    localStorage.removeItem('burger:userData', JSON.stringify(userInfo));
  };

  useEffect(() => {
    const userInfoLocalStorage = localStorage.getItem('devburger: userData');

    if (userInfoLocalStorage) {
      setUserInfo(JSON.parse(userInfoLocalStorage));
    }
  }, []);

  return (
    <UserContext.Provider value={{ userInfo, putUserData, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('user must be a valid context');
  }
  return context;
};
