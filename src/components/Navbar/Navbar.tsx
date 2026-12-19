
import RouteLogo from "../../assets/route.png";
import {Bars} from "@gravity-ui/icons";
import {Button, Dropdown , Separator} from "@heroui/react";
import { House , User ,MessageCircle ,Settings } from "lucide-react";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { authContext } from "../context/authContext.tsx";
import { userData } from "../context/userDataContext.tsx";


export default function Navbar() {

  //
    const UserContext = useContext(userData);

  if (!UserContext) return null;

  const { MyData } = UserContext;
//------------------------------------------------------//

const context = useContext(authContext);
const navigate =useNavigate();

if (!context) {
  throw new Error("AuthProvider is missing");
}

const { setToken } = context;



function logOut() {
  localStorage.removeItem("token");
  setToken(null);
  navigate("/auth/login")  ;
}









  return (
  <>
  <div className="relative">

  <nav className="bg-white  p-2 border-b border-slate-200 shadow-b-lg  fixed top-0 right-0 left-0 z-999 ">
    <div className="container mx-auto flex justify-between items-center ">


    <div className="logo-Route flex gap-3 items-center ">
<img  src={RouteLogo}  className="w-[50px]  rounded-lg"/>
<h1 className="font-extrabold text-2xl hidden  md:block">
 Route Posts
</h1>
    </div>
    <div className="nav-links md:flex   ">
<div className="nav-links md:flex bg-slate-50 rounded-2xl  py-1 px-2  border border-slate-200">




      <ul className=" flex justify-center  items-center gap-4 text-slate-500 font-extrabold ml-2  cursor-pointer">
        <li  className=" flex gap-1 bg-white text-blue-500 pl-5 pr-5 px-3 py-2 rounded-xl -ml-3" onClick={ () => {navigate("/app/feedLayouts/feed")} } >
             <House className="sm:flex"    />
       <span className="hidden lg:flex">
         Feed
        </span>
        </li>

            <li className=" flex gap-1" onClick={ () => {navigate("/app/profile")} } >
<User  className="sm:flex"/>
        <span className="hidden lg:flex">
          profile
        </span>
        </li>
            <li className="flex gap-1 mr-2">
            <MessageCircle className="sm:flex" />
   <span className="hidden lg:flex">
        Notifications
        </span>

        </li>

      </ul>

    </div>


    </div>
    <div className="info-user  flex justify-between  items-center  bg-slate-50  hover:bg-slate-100 px-2 py-2  rounded-4xl border-1 border-slate-200 cursor-pointer">
<img src={MyData?.photo} className="w-[50px] h-[35px] rounded-full object-contain mr-1  -ml-1"/>



  <h5 className="name-user font-medium text-lg hidden md:block">
  {MyData?.name}

</h5>

 <Dropdown>
      <Button isIconOnly aria-label="Menu"  className="bg-slate-50 text-slate-600 ">
        <Bars className="outline-none font-bold" />
      </Button>
      <Dropdown.Popover className="min-w-[270px] p-4 mr-10 mt-2">
        <Dropdown.Menu
          disabledKeys={["delete-file"]}
          onAction={(key) => console.log(`Selected: ${key}`)}
        >
          <Dropdown.Section>

            <Dropdown.Item id="profile" textValue="profile" className="hover:bg-slate-100" onClick={ () => {navigate("/app/profile")} } >
              <div className="flex h-8 items-center justify-center pt-px text-slate-600" >
              <User size={16} strokeWidth={2} />
              </div>
              <div className="flex flex-col text-slate-600 font-medium">
            Profile
              </div>

            </Dropdown.Item>
            <Dropdown.Item  id="setting" textValue="setting" className="hover:bg-slate-100" onClick={ () => {navigate("/app/setting")} }  >
              <div className="flex h-8 items-center justify-center pt-px  text-slate-600  ">
             <Settings size={16} strokeWidth={2} />
              </div>
              <div className="flex flex-col  text-slate-600 font-medium ">
            Setting
              </div>

            </Dropdown.Item>






          </Dropdown.Section>
           <Separator className="mt-1 mb-1" />
            <Dropdown.Item id="" textValue="" className="hover:bg-red-100/70 mt-1" onClick={() => logOut()}  >
              <div className="flex h-8 items-center justify-center ">
              </div>
              <div className="flex flex-col text-md  font-bold text-red-500 ">
       Log Out
              </div>

            </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>

</div>

</div>





  </nav>




</div>


  </>
  )
}
