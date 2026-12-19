
import { useNavigate } from "react-router";

import { Outlet } from "react-router";

import { useState } from "react";



export default function AuthLanding() {

const [active, setActive] = useState("login");
 const navigate = useNavigate();





  return (
<>
<section className="bg-white h-fit rounded-2xl p-4 mx-10 mb-10  shadow-lg">

  <div>
    <h2 className="block md:hidden lg:hidden primary-text font-bold text-center text-4xl mt-3">
      Route Posts
    </h2>
    <p className="block md:hidden lg:hidden secondary-text text-center font-medium text-3xl mt-3">
      Connect with friends and the world around you on Route Posts.
    </p>
  </div>
<div className="btn-user mt-5 bg-main rounded-2xl flex justify-between p-1 items-center w-full ">

  <div className={` bg-white flex-1 py-2 rounded-md shadow-sm cursor-pointer

      ${active === "login"
        ? "bg-white  primary-text text-center font-bold "
        : "bg-main secondary-text text-center font-bold rounded-md mx-1"
      }`}
onClick={() => {    setActive("login"),navigate("/auth/login") } } >
    <p>
          Login
    </p>
  </div>

  <div className={` flex-1 text-center font-bold cursor-pointer
      ${active === "register"
        ? "bg-white primary-text text-center p-2 rounded-md"
        : "bg-main secondary-text"
      }`}

   onClick={() => {
       setActive("register");
    navigate("/auth/register")}
   }>
    <p>
      Register
    </p>
  </div>

</div>

<div className="p-4 ">

< Outlet />
  </div>

</section>







</>
  )
}
