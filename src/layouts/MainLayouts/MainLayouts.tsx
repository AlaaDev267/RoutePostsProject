import Navbar from "../../components/Navbar/Navbar";
import { Outlet } from "react-router";
export default function MainLayouts() {
  return (
   <>

<Navbar/>
<main className="bg-main w-screen   lg:h-screen pt-15   ">
  <div className="container mx-auto  ">
<Outlet/>

  </div>





</main>


   </>
  )
}
