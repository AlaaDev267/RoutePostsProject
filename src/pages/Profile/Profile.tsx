
import {Mail ,Users ,FileText ,Bookmark} from "lucide-react";
import { useContext } from "react";
import { userData } from "../../components/context/userDataContext";


export default function Profile() {

    const context = useContext(userData);

  if (!context) return null;

  const { MyData } = context;


   const cardFollow =[
  {
      text: "Followers",
num: MyData?.followersCount  ?? 0,

    },
      {
      text: "Following",
      num: MyData?.followingCount ?? 0,

    },
       {
      text: "Bookmarks",
      num: MyData?.bookmarksCount ?? 0,


    }
  ];





























  return (
 <>
<section className="info-user-profile container  md:mx-auto lg:mr-40 py-5  px-2  sm:mx-5 sm:px-5 lg:px-8 ">

<div className="top-card   h-55        rounded-t-4xl      relative
bg-[linear-gradient(112deg,#0f172a_0%,#1e3a5f_36%,#2b5178_72%,#5f8fb8_100%)]
">


  <div className="card-info-user absolute top-40 bottom-10 h-fit
left-3 right-3 sm:left-5 sm:right-5 lg:left-10 lg:right-10
   p-8   md:left-3 md:right-4  shadow-t-md
rounded-4xl border border-white/60 bg-white/92   backdrop-blur-xl  ">
  <div className="block   md:flex  lg:flex justify-between items-center       ">
    <div className="img-user         flex gap-2  flex-wrap items-center  ">
    <div className="bg-white border-7 rounded-full border-slate-100 shadow-2xl  w-fit    " >
        <img src={MyData?.photo} className="w-25 rounded-full" alt="img-user-default"/>
    </div>
    <div className="user-name mt-4" >
<h1 className="font-bold text-black   mb-1  text-3xl" id="fullName ">
{MyData?.name}
</h1>
<h6 className="  text-[#97A3B4] font-medium text-lg "  id="userName">
 @ {MyData?.username}
</h6>
<p className="flex gap-3  text-[#0B57D0]   py-1        mt-2 font-bold  rounded-3xl px-3   border border-sky-200       bg-[#EEF6FF]">
 <Users strokeWidth={1.25} />
  Route Posts member
</p>
    </div>


    </div>
    <div className="cards-follow   grid   grid-cols-3 gap-2">
    {cardFollow.map( card =>
      <div className="py-3 px-7  text-center mt-5 bg-white/80 border-2 border-slate-200  rounded-2xl" >
        <h6 className="font-xs text-4 px-1        lg:-px-2 lg:font-bold text-accent mb-2 text-md uppercase ">
{card.text}
        </h6>
        <p className="font-bold text-2xl sm-text-md">
{card.num}

        </p>

      </div>
)}

    </div>

  </div>






<div className=" grid grid-cols-1 lg:grid-cols-[60%_40%] mt-5 p-5 gap-6 ">
    <div className="bg-[#F8FAFC] border border-slate-200 shadow-xs p-5 rounded-2xl">
 <h6 className="font-bold">
  About
 </h6>
 <div className="lg:mb-15 mt-4      font-medium      text-[#45556C]">
  <div className="flex gap-4 mb-3">
   <Mail strokeWidth={1.25} />
   <p>
   {MyData?.email}
   </p>
  </div>
    <div className="flex gap-4">
<Users strokeWidth={1.25} />
   <p>
Active on Route Posts
   </p>

  </div>

 </div>

    </div>
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:gap-4  ">
      <div className="bg-card p-4 rounded-xl border-1 border-slate-300    lg:-mb-5">
       <h5 className="primary-text font-bold uppercase text-xs">
        My posts
       </h5>
       <span className="font-bold text-2xl">
      0 ??
       </span>
      </div>
   <div className="bg-card p-4 rounded-xl border-1 border-slate-300  mt-3 md:mt-0  lg:mt-4">
       <h5 className="primary-text font-bold uppercase text-xs">
       Saved posts
       </h5>
       <span className="font-bold text-2xl">
      {MyData?.bookmarksCount}
       </span>
      </div>
    </div>


  </div>
</div>

</div>

<div className="bg-white  h-170 md:h-160  lg:h-140 rounded-b-4xl shadow-xl" id="card-bottom">


  </div>




 </section>


   <div className="container mx-auto md:mx-auto lg:mr-40  px-3  sm:mx-5 sm:px-5 lg:px-8  ">
    <div className="bg-white rounded-xl shadow-xl p-5 mx-auto border border-slate-200">
      <div className="flex items-center gap-2">
        <button className="flex gap-2">
       <FileText size={16} strokeWidth={1.5}    className="mt-1" />
          My Posts
        </button>

  <button className="flex gap-2">
   <Bookmark size={16} strokeWidth={1.5} className="mt-1"/>
     Saved
        </button>
      </div>

    </div>



  </div>
 </>
  )
}
