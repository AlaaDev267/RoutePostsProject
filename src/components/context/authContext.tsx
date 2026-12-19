
import React, { createContext, useState } from "react";



type User = {
  _id: string;
  name: string;
  username: string;
  photo: string;
};





type AuthContextType = {
  token: string | null;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
  currentUser: User | null;
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;


};






export const authContext = createContext<AuthContextType | null>(null);

export default function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );
const [currentUser, setCurrentUser] = useState<User | null>(null);
  return (
    <authContext.Provider value={{ token, setToken , currentUser ,setCurrentUser }}>
      {children}
    </authContext.Provider>
  );
}
