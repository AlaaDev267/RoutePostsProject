import { Earth, FaceSlightlySmiling, Send } from "lucide-react";
import Sidebar from "../../components/Sidebar/Sidebar.tsx";
import SuggestSidebar from "../../components/SuggestSide/SuggestSide.tsx";

import EmojiPickerComponent from "../../components/EmojiPicker/EmojiPickerComponent.tsx";
import { BookImage} from "lucide-react";
import { Outlet } from "react-router";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { CreatePost } from "../../services/CreatePost.ts";
import { getNewsFeed} from "../../services/postService.ts";
import type { postCardI } from "../../types/postCard.ts";
import { userData } from "../../components/context/userDataContext.tsx";

import {Button, Dropdown, Label} from "@heroui/react";



import type {Selection} from "@heroui/react";
import PostsSkeleton from "../../components/Post/PostsCard/PostsSkeleton.tsx";




export default function FeedLayouts() {




    const context = useContext(userData);

  if (!context) return null;

  const { MyData } = context;




  const [selected, setSelected] = useState<Selection>(new Set(["bold"]));
  //const selectedItems = Array.from(selected);

useEffect(() => {
  async function fetchPosts() {
    try {
         setIsLoading(true);
      const response = await getNewsFeed();

      setPost(response.data.data.posts);
    } catch (error) {
      console.log(error);
    }finally {
      setIsLoading(false);
    }

  }

  fetchPosts();
}, []);






 // emoji ==>   lib
  const [text, setText] = useState("");
  console.log(text)
  const [showEmoji, setShowEmoji] = useState(false);


//-------------------------------------------------//
type CreatePostFormValues = {
  body: string;
  image: FileList;
};

const [Post, setPost] = useState<postCardI[]>([])
const [isLoading, setIsLoading] = useState(true);




async function refetchPost() {
  try {
    const response = await getNewsFeed();

    setPost(response.data.data.posts);

  } catch (error) {
    console.log(error);
  }
}





  //useForm
  const { register,handleSubmit,reset} = useForm<CreatePostFormValues>()

console.log(Post)

async function onSubmit(data: CreatePostFormValues) {
  const formData = new FormData();

  formData.append("body", data.body);

  if (data.image?.[0]) {
    formData.append("image", data.image[0]);
  }


  try {
   await CreatePost( formData);


    const response = await getNewsFeed();
    console.log("NEW POST:", response.data);
   const newPost = response.data.data.posts;


console.log("Create Post:", response.data);
console.log("NEW POST OBJECT:", newPost);
console.log("NEW POST USER:", newPost.user);

setPost(newPost);

    //setPost((prev) => [newPost, ...prev]);

reset();
//setImagePreview(null);
    console.log("Full response:", response);
    console.log("Returned data:", response.data.data);

  } catch (error) {
    console.log(error);
  }



}


  return (
   <>
     <div className="container mx-auto  grid grid-cols-1  md:grid-cols-1 lg:grid-cols-[18%_55%_25%] gap-4 pt-7 px-3 ">

      <div className="order-2 md:order-1 mt-3 ">
<Sidebar />
    </div>


<div className="order-3 md:order-3 lg:order-2 -ml-1  bg-main" id="feed-content">
  <div className="share-post bg-white p-5 rounded-2xl shadow-md border-2 border-slate-200">
    <div className="flex gap-3 pt-1   items-center">
      <div className="rounded-xl">
        <img src={MyData?.photo} className="w-15 h-15 rounded-4xl border border-slate-100 shadow-xl"/>
      </div>
      <div>
        <h6 className="font-bold    mb-1     ">
         {MyData?.name}
        </h6>


      <Dropdown>
        <Button aria-label="Menu" className="bg-[#F1F5F9]  pr-4  text-[#314158]">
      <Earth size={28}  strokeWidth={1.5}  className="mr-1  " />
          Public
        </Button>
        <Dropdown.Popover>
     <Dropdown.Menu   className="p-3"
            selectedKeys={selected}
            selectionMode="multiple"
            onSelectionChange={setSelected}
          >
            <Dropdown.Item id="bold" textValue="Bold">
              <Label>
                Public
                </Label>
              <Dropdown.ItemIndicator />
            </Dropdown.Item>
            <Dropdown.Item id="italic" textValue="Italic">
              <Label>
                Followers
              </Label>
              <Dropdown.ItemIndicator />
            </Dropdown.Item>
            <Dropdown.Item id="underline" textValue="Underline">
              <Label>
                Only Me
              </Label>
              <Dropdown.ItemIndicator />
            </Dropdown.Item>
</Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>

      </div>
      <div>

      </div>

    </div>
<div className="write-post mt-5">








    <form onSubmit={handleSubmit(onSubmit)}>
      <textarea
        {...register("body")}
       placeholder=" What's on your mind , name?" className=" mb-4 text-slate-600 text-bold text-xl p-4 bg-slate-50 w-full border border-slate-200 rounded-2xl h-40 hover:bg-white focus:outline focus:outline-sky-500 "/>

<hr className=" border-slate-300 mb-1"/>
<div className="block md:flex justify-between items-center" >
  <div className="block md:flex  items-center mt-4            ">

<div    className="  flex gap-2    items-center          font-medium  p-2 rounded-lg  cursor-pointer text-slate-600 hover:bg-slate-100">


   <input type="file" className="hidden"   accept="image/*"   />
<BookImage size={20}  className="text-emerald-500"/>
      Photo/Videos

</div>




<div className="flex gap-2  items-center    text-[#526277]  cursor-pointer hover:bg-slate-100 p-2 rounded-lg  "      onClick={() => setShowEmoji((prev) => !prev)}        >



<FaceSlightlySmiling size={20} strokeWidth={2} color=" #FD9B04 "     />
      {showEmoji && (
            <div className="absolute top-117  ml-40">
        <EmojiPickerComponent
          onSelect={(selectedEmoji) => {
            setText((prev) => prev + selectedEmoji);
          }}
        />
        </div>
      )}


<span>
   Feeling/actives
  </span>





</div>


</div>
  <div className="mt-3   items-center ">
    <button className="bg-blue-300 text-white p-3 px-4 font-bold text-xl rounded-xl flex   gap-2">
      Posts
<Send  className="mt-1"/>
    </button>
  </div>

</div>
    </form>

  </div>

  </div>
  <div className="no-posts-feed mt-5 bg-white shadow-md border-2 border-slate-200 rounded-2xl p-10 mb-10"  id="noPosts">
<p className="text-center text-slate-500 text-lg font-medium"  >
  No posts yet. Be the first one to publish.
</p>
  </div>
{isLoading ? (
  <PostsSkeleton/>
) : (
  <Outlet     context={{   Post: Post,  refetchPost: refetchPost }}    />
)}







</div>





<div className="order-2 md:order-2 mt-3">
<SuggestSidebar/>
</div>





    </div>








   </>
  )
}
