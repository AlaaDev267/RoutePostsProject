import {Newspaper ,Sparkles ,Earth,Bookmark } from"lucide-react";
import { useNavigate } from "react-router";

export default function Sidebar() {

 const navigate = useNavigate();


  return (
  <>
<aside className="bg-white rounded-2xl py-2 px-2 shadow-lg border-2 border-slate-200 ">
  <div className="links-side font-bold secondary-text    grid grid-cols-[50%_50%] md:grid-cols-2 lg:grid-cols-1">
    <div className="bg-[#e7f3ff] text-[#1877f2] flex gap-3 mb-3 p-2 rounded-lg " onClick={()=>navigate("/app/feedLayouts/feed")}>
  <Newspaper strokeWidth={1} />
      <span>
        Feed
      </span>
    </div>
       <div className=" flex gap-3 mb-3 p-3  rounded-lg  hover:bg-slate-100" onClick={()=> navigate("/app/feedLayouts/myPosts")}>
<Sparkles strokeWidth={1} />
      <span>
    My Posts

      </span>
    </div>
      <div className=" flex gap-3 mb-3 p-3 rounded-lg hover:bg-slate-100 fo" onClick={() => navigate("/app/feedLayouts/Community")}>
 <Earth strokeWidth={1} />
      <span>
   Community

      </span>
    </div>

      <div className=" flex gap-3 mb-3 p-3 rounded-lg hover:bg-slate-100" onClick={() => navigate("/app/feedLayouts/saved")} >
<Bookmark strokeWidth={1} />
      <span>
     Saved
      </span>
    </div>
  </div>

</aside>

  </>
  )
}
