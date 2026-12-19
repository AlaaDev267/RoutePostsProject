
import { Users ,Search, UserPlus } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { getFollowSuggestions } from "../../services/getFollowSuggestions";
import { authContext } from "../context/authContext";
import type { Friends } from "../../types/Friends";



export default function SuggestSidebar() {




  const context = useContext(authContext);

  if (!context) {
    throw new Error("AuthContext Provider is missing");
  }

  const { token } = context;








  const [friends, setFriends] = useState<Friends[]>([]);

useEffect(() => {
  async function getFriends(token: string) {
    try {
      const response = await getFollowSuggestions(token);

      const suggestions = response.data.suggestions;
      setFriends(suggestions)


console.log(friends)
      console.log(suggestions);

    } catch (error) {
      console.log(error);
    }
  }

  if (token) {
    getFriends(token);
  }
}, [token]);


  return (
   <>

<aside className="bg-white rounded-xl border border-slate-200 shadow-md h-fit p-4">
  <div className="flex justify-between items-center">
    <div className="flex gap-2  mb-2">

      <Users strokeWidth={1.75} className="text-[#1f6fe5] "/>
<h4 className="font-bold text-md ">
Suggested Friends
</h4>
    </div>
<div className="flex items-center gap-2">
      <span className="bg-slate-100 rounded-3xl px-2 font-bold">
      5
    </span>
    <span className="text-blue-500 font-bold block lg:hidden cursor-pointer">
      Show
    </span>
</div>

  </div>
  <div>
    <form className="mt-3 relative hidden  lg:block  ">
   <Search size={18} strokeWidth={1.5}  className="mt-3 absolute ml-2 text-slate-500 " />
      <input type="search"
       placeholder="       suggest friends....." className="  mb-3  w-full bg-slate-100 border border-slate-300 rounded-xl  p-2"/>



{friends.map((friend:Friends) => (
  <div key={friend._id} className="bg-slate-50/30  border border-slate-100 mb-3 px-2 py-3  mt-2   rounded-2xl    ">
<div className="flex justify-between  mb-3">

<div className="flex gap-2 items-center">
    <img src={friend.photo} alt={friend.name}  className="rounded-4xl  w-10"   />

<div>
    <h6 className="font-bold text-lg">{friend.name.slice(0, 10)  }...</h6>

    <p  className="text-[#708195]"> @{friend.username    }</p>


</div>

</div>
<p className=" bg-[#D8EBFF]/20   text-[#2E84F3]  font-bold  flex gap-1      px-3 py-0  rounded-2xl    items-center">
<UserPlus size={20} strokeWidth={2} />
  Follow
</p>


</div>



    <span className="bg-[#F1F5F9]  text-sm   text-[#9CA9BA] px-2 py-1 rounded-xl  ">{friend.followersCount} Followers</span>
{



    <span   className="bg-[#D8EBFF]/20   text-[#2E84F3]   text-sm    px-2 py-1 rounded-xl  "      >

      {friend.mutualFollowersCount}
    </span>





}
  </div>
))}


<p className="text-center bg-[#F1F5F9]   text-lg   font-bold  text-[#4F5D71]  rounded-2xl         py-2  border border-slate-100      ">
  View more
</p>


    </form>

  </div>


</aside>




   </>
  )
}
