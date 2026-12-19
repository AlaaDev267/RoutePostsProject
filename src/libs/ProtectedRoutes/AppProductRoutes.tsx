import type React from "react";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import { authContext } from "../../components/context/authContext.tsx";


export default function AppProductRoutes({children} :{children:React.ReactNode} ) {

const context = useContext(authContext);

if (!context) {
  throw new Error("AuthProvider is missing");
}

const { token } = context;





const navigate = useNavigate();
useEffect(() => {
if (!token) {
  navigate("/auth/login");
}
}, [token])





  return (

    <>
    {children}
    </>

  )
}
