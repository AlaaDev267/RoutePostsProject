import type React from "react";
import { useContext } from "react";
import { Navigate } from "react-router";
import { authContext } from "../../components/context/authContext.tsx";


export default function AuthProductRoutes({children} :{children:React.ReactNode} ) {
const context = useContext(authContext);

if (!context) {
  throw new Error("AuthProvider is missing");
}

const { token } = context;


if (token) {
    return <Navigate to="/app" replace />;

}






  return (

    <>
    {children}
    </>

  )
}
