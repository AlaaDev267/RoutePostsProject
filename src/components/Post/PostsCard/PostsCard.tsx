import {  Earth, Ellipsis, MessageCircle, Repeat2, Share2, ThumbsUp } from "lucide-react";

import {Button, Dropdown, Label} from "@heroui/react";

import {AlertDialog} from "@heroui/react";
import type { postCardI } from "../../../types/postCard";
import { useNavigate } from "react-router";
import { useContext,    useState } from "react";
import TopComment from "../Comments/TopComment/TopComment.tsx";
import CommentDetails from "../Comments/CommentDetails/CommentDetails";
import { userData } from "../../context/userDataContext.tsx";
import PostEdit from "../PostEdit/PostEdit.tsx";
import { DeletePost, LikeAndUnLike } from "../../../services/postService.ts";
//import { getNewsFeed, LikeAndUnLike } from "../../../services/postService.ts";
//import PostEdit from "../PostEdit/PostEdit.tsx";
//import { BookmarkSaved } from "../../../services/BookmarkService.ts";


type PostCardProps = {
  post: postCardI;
  refetchPost: () => Promise<void>;
};







export default function PostsCard(  {post,  refetchPost}: PostCardProps){




const navigate= useNavigate();



    const context = useContext(userData);
    if (!context) return null;
    const { MyData } = context;




const [ViewMoreComment, setViewMoreComment] = useState(false)
//const isMyPost = post.user._id === currentUser._id;

const [ShowEdit, setShowEdit] = useState<boolean>(false)





// fn == time
function getTimeDifference(createdAt: string) {
  // date now (obj)
  const now = new Date();

  // post date
  const postDate = new Date(createdAt);

  const difference = now.getTime() - postDate.getTime();
  // Milliseconds  ==> date post

   //  Milliseconds  to seconds
  const seconds = Math.floor(difference / 1000);
  //seconds (1s) to minutes(30s )
  const minutes = Math.floor(seconds/ 60);
  //minutes(60s)   to hour (60m)
  const hours = Math.floor(minutes / 60);
  //hours (60m) to days (24h)
  const days = Math.floor(hours / 24);
  //days to months (30 day)
  const months = Math.floor(days / 30);

//==============================================//
if (difference < 0) {
  return "Just now";
}

  if (seconds < 60) {
    return "Just now";
  } else if (minutes < 60) {
    return `${minutes} minutes ago`;
  } else if (hours < 24) {
    return `${hours} hours ago`;
  } else if (days < 30) {
    return `${days} days ago`;
  } else if (months < 12) {
    return `${months} months ago`;
  } else {
    const years = Math.floor(months / 12);
    return `${years} years ago`;
  }
}

// fn to
{/*


async function handleBookmark(_id: string) {
  try {
    const data = await BookmarkSaved(post._id)
    console.log(data);
  } catch (error) {
    console.log(error);


  }
}





  */}






//
  async function PostLike() {
    try {

      const response = await LikeAndUnLike(post._id);
console.log(response)

   await refetchPost();

    } catch (error) {
      console.log(error);
    }
  }

//--------------------------------------------//

const [ShowAlertDelete, setShowAlertDelete] = useState<boolean>(false)
// deletePost


  async function DeleteUserPost() {
    try {

      const {data} = await DeletePost(post._id);
console.log(data)
setShowAlertDelete(true)

   await refetchPost();

    } catch (error) {
      console.log(error);
    }
  }











  return (
  <>
  <article className="bg-[#FFFFFF] rounded-2xl border-1 border-slate-50  shadow-lg w-full mb-4">
    <div className="top-card  pt-4 px-4 flex justify-between items-center">
      <div className="flex gap-3 rounded-xl">
        <img src={post.user.photo} className="w-15 h-15  object-cover rounded-4xl"/>
        <div className="mt-1">
          <h6  className="font-bold " id="userName">
          {post.user.name}
          </h6>
          <div className="flex gap-2  flex-wrap items-center ">
             <span id="userName" className="text-[#0F172B]">
         @{post.user.username}.
          </span>

          <span className="text-[#314158] font-medium"  id="time-post-create">
           {getTimeDifference(post.createdAt)}
          </span>
          <span className="flex gap-2 items-center  capitalize  text-[#0F172B]" id="privacy-post">
          <Earth size={14}  className="" />
          {post.privacy}
          </span>

          </div>

        </div>


      </div>
      <div>

{post.user._id === MyData?.id ?(

  <Dropdown>
      <Button aria-label="Menu" className="bg-slate-100">
      <Ellipsis size={28} color="#2d2d2e" />
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu         onAction={(key) => {
          if (key === "edit-file") {
            setShowEdit(true);
          }
        }}
>


          <Dropdown.Item id="edit-file" textValue="Edit file">


            <Label >
              Edit  Post
              </Label>








          </Dropdown.Item>
          <Dropdown.Item id="delete-file" textValue="Delete file" variant="danger"   onAction={() => setShowAlertDelete(true)}  >
            <Label  >

              Delete Post

              </Label>
          </Dropdown.Item>

               <Dropdown.Item id="copy-link" textValue="Copy link">
            <Label>Save Post</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
):(

 <Dropdown>
      <Button aria-label="Menu" className="bg-slate-100">
      <Ellipsis size={28} color="#2d2d2e" />
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>

               <Dropdown.Item id="copy-link" textValue="Copy link">
            <Label>Save Post</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>







)
}

   <AlertDialog  isOpen={ShowAlertDelete}>

      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="w-150  " >
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>

              <AlertDialog.Heading   className="mb-4 font-bold    test-block"      >
Confirm action

              </AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>

<div className="flex gap-3">
  <div>
   <AlertDialog.Icon status="danger" />
  </div>
  <hr/>
<div>

  <p className="font-bold text-black text-lg">
    Delete this post?
  </p>
  <p>
This post will be permanently removed from your profile and feed.

  </p>
</div>

</div>


            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button   onClick={DeleteUserPost} slot="close" variant="danger">
                Delete Project
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>





      </div>















    </div>
    <div className="content-card mt-4  mb-1 ">


{ShowEdit ? ( <PostEdit  post={post}  setShowEdit={setShowEdit}
  refetchPost={refetchPost} />
) : (
  <>
    {post.body && (
      <p className="px-4 py-3">
        {post.body}
      </p>
    )}

    {post.image && (
      <img
        src={post.image}
        className="h-full w-full object-cover"
        alt=""
      />
    )}
  </>
)}





    </div>
    <div className="footer-card  md:px-3 ">
      <div className="block md:flex justify-between py-2    items-center  px-3 ">
 <div className="flex gap-4 items-center">

    <ThumbsUp size={30} className="text-white bg-blue-500 p-2 rounded-2xl"/>
  <p className="hover:text-blue-600 font-medium text-xl  cursor-pointer hover:border-b-2 border-blue-600 text-slate-500">
    {post.likesCount} likes
  </p>
 </div>
 <div className="flex gap-3 items-center text-slate-500 font-medium  flex-wrap">
 <div className="flex gap-1 items-center ">
 <Repeat2 size={18} />
  <p className="">{post.sharesCount}  share   </p>

 </div>

    <span>
   {post.commentsCount}  comments

      </span>
      <button className="text-[#1877F2] font-bold hover:bg-[#E7F3FF] p-2 rounded-xl" onClick={()=> navigate(`/app/postDetails/${post._id}`)}>
 View details
      </button>
 </div>
      </div>

      <hr/>
      <div className=" flex  justify-center px-5  gap-2 md:gap-4  flex-wrap font-medium  text-[#5F6D81]  items-center   py-1">
<button className="flex gap-2 items-center content-center     hover:bg-slate-100 py-3 rounded-md md:px-10   "
onClick={PostLike}>

 <ThumbsUp size={16} />
       <p className="mr-10">


        Likes
          </p>
</button>


      <button
      className="flex gap-2 items-center hover:bg-slate-100 py-3 rounded-md md:px-10  content-center  "
onClick={() => setViewMoreComment(prev => !prev)}



      >
    <MessageCircle size={16} />
     <p>

             Comments</p>
    </button>
      <button className="flex gap-2 items-center hover:bg-slate-100   py-3 rounded-md md:px-10  content-center   ">
   <Share2 size={16} />
  <p>
 Share
  </p>


    </button>




      </div>




    </div>



{!ViewMoreComment ? (
    <TopComment post={post}   onViewMoreComment={() => setViewMoreComment(true)}  />

) : (
  <CommentDetails post={post} postId={post.id}     />
)}



  </article>





  </>
  )
}
{/*


{isMyPost ? (


  <Dropdown className="">
      <Button aria-label="Menu" className="p-3 rounded-3xl hover:bg-[#F1F5F9] bg-slate-100 text-[#314158]  cursor-pointer "
onClick={()=> handleBookmark}

      >
       <Ellipsis size={50} />
      </Button>
      <Dropdown.Popover className="-ml-45">
        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)} className="p-3 ">

          <Dropdown.Item id="copy-link" textValue="Copy link">
            <Label className="flex gap-2">
<Bookmark size={20} color="#0d0d0c" strokeWidth={1.25} />
 Saved

            </Label>
          </Dropdown.Item>

          <Dropdown.Item id="copy-link" textValue="Copy link">
            <Label className="flex gap-2">
<Bookmark size={20} color="#0d0d0c" strokeWidth={1.25} />
 Saved

            </Label>
          </Dropdown.Item>

          <Dropdown.Item id="copy-link" textValue="Copy link">
            <Label className="flex gap-2">
<Bookmark size={20} color="#0d0d0c" strokeWidth={1.25} />
 Saved

            </Label>
          </Dropdown.Item>


        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>












) : (

  <Dropdown className="">
      <Button aria-label="Menu" className="p-3 rounded-3xl hover:bg-[#F1F5F9] bg-slate-100 text-[#314158]  cursor-pointer "
onClick={()=> handleBookmark}

      >
       <Ellipsis size={50} />
      </Button>
      <Dropdown.Popover className="-ml-45">
        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)} className="p-3 ">


          <Dropdown.Item id="copy-link" textValue="Copy link">
            <Label className="flex gap-2">
<Bookmark size={20} color="#0d0d0c" strokeWidth={1.25} />
 Saved

            </Label>
          </Dropdown.Item>


        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>

)}







  */}