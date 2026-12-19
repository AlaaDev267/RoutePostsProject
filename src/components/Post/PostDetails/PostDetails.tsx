
import {
  Globe,
  MoreHorizontal,
  ThumbsUp,
  MessageCircle,
  Share2,
X,
  Smile,

} from "lucide-react";
import { useParams } from "react-router";
import { getSinglePost } from "../../../services/postIdService.ts";
import { useEffect, useState } from "react";
import type { postCardI } from "../../../types/postCard.ts";




import { Link } from "react-router";
import PostComment from "../Comments/PostComments/PostComments.tsx";
import type { CommentUI } from "../../../types/CommentPost.ts";


type PostCommentsProps = {

  comments: CommentUI[];
};



export default function PostDetails(  {comments}: PostCommentsProps) {


const  {postId } = useParams();
if (!postId) {
  return <p>Post not found</p>;
}


const [Details, setDetails] = useState<postCardI |null>(null)










console.log(Details)
//single post by id
async function getPostId(id:string) {
  const {data} = await getSinglePost(id)


  const postDetails:postCardI = data.data.post;
  console.log(postDetails)
  setDetails(postDetails)

}
useEffect(() => {
  getPostId(postId!)

}, [])


/*function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Africa/Cairo",
  }).format(new Date(dateString));
}



*/




  return (
    <>


   <div className="flex items-start gap-3 bg-gray-100 p-4">
      {/* Close — same row as details, left side */}
      <Link
        to="/feed"
        className="mt-2 shrink-0 rounded-full bg-gray-200 p-2 text-gray-700 hover:bg-gray-300"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </Link>

      <div className="flex  min-w-0 flex-1 overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="flex flex-1 items-center justify-center">
          <img
            src={Details?.image}

            className="max-h-full max-w-full n"
          />
        </div>

        {/* Right: post details + comments */}
        <div className="flex w-full max-w-md flex-col border-l border-gray-200">
          {/* Header */}
          <div className="flex items-start gap-3 border-b border-gray-200 p-4">
            <img
              src={Details?.user.photo}
              alt={Details?.user.name}
              className="h-10 w-10 shrink-0 rounded-full object-cover"
            />

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-[15px] font-semibold text-gray-900">
                {Details?.user.name}
              </h3>
              <p className="truncate text-sm text-gray-500">
                @{Details?.user.username}
              </p>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                <span>{Details?.createdAt}</span>
                <span>·</span>
                <Globe className="h-3 w-3" />
                <span>{Details?.privacy}</span>
              </div>
            </div>

            <button
              type="button"
              className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
              aria-label="More options"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable: body + comments */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            <p className="text-[15px] leading-relaxed text-gray-900">
              {Details?.body}
            </p>
            <div className="flex items-center justify-between py-2.5 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-white">
                  <ThumbsUp className="h-3 w-3 fill-white" />
                </span>
                <span>{Details?.likesCount}</span>
              </div>
              <div className="flex items-center gap-3">
                <span>{Details?.commentsCount} comments</span>
                <span>{Details?.sharesCount} shares</span>
              </div>
            </div>

            <div className="flex border-t border-b border-gray-200 py-1">
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                <ThumbsUp className="h-5 w-5" />
                Like
              </button>
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                <MessageCircle className="h-5 w-5" />
                Comment
              </button>
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                <Share2 className="h-5 w-5" />
                Share
              </button>
            </div>

          <PostComment  comments={comments}    postId={postId}/>
          </div>

          {/* Stats + actions + comment input */}
          <div className="border-t border-gray-200">


            <div className="flex items-center gap-2 p-3">
              <img
                src={Details?.user.photo}
                alt="You"
                className="h-8 w-8 shrink-0 rounded-full object-cover"
              />
              <div className="flex flex-1 items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
                <input
                  type="text"
                  placeholder="Write a comment..."
                  className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
                  readOnly
                />
                <button
                  type="button"
                  className="text-gray-500 hover:text-gray-700"
                  aria-label="Emoji"
                >
                  <Smile className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>










    </>
  );
}
