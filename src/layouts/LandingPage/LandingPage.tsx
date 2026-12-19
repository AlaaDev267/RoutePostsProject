import AboutLanding  from "../../components/AboutLanding/About.tsx";
import { Outlet } from "react-router";


export default function LandingPage() {
  return (
<section className="bg-[#F0F2F5] min-h-screen flex justify-center items-center">
  <div className="container  grid grid-cols-1  md:grid-cols-1 lg:grid-cols-[50%_45%] lg:gap-16 md:gap-8">

    <div className="order-2 md:order-2  lg:order-1 p-5">
<AboutLanding />
    </div>

<div className=" mt-25  order-1 md:order-1 lg:order-2">
           <Outlet />
</div>
  </div>

</section>
  )
}
