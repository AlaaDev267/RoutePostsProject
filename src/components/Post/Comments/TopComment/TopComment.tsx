
import type { postCardI } from "../../../../types/postCard";
type Props = {
  onViewMoreComment: () => void;
};


export default function TopComment(  {post,  onViewMoreComment,}: {  post: postCardI;} & Props)     {


  return (
    <>

  {post.topComment?._id &&
    <div className="px-7 py-4 mb-5 bg-[#F8FAFC] rounded-2xl  border-2 border-slate-100 mx-3 " id="top-comment">
      <div className="">
        <h6 className="text-slate-500 font-bold mb-4">Top Comment</h6>
        <div className="flex gap-3 rounded-fill">
          <img src={post.topComment.commentCreator?.photo} className="rounded-fill   object-contain w-[40px]"/>
  <div className="bg-white p-3 rounded-lg w-full" id="content-comment">
<h6 id="user-comment" className="font-bold">
{post.topComment.commentCreator?.name}
</h6>
<p id="user-comment">
{post.topComment.content}
</p>
  </div>

        </div>

 <button  onClick={onViewMoreComment}     className="text-[#1877F2] hover:border-b-2 border-[#1877F2]    cursor-pointer  font-bold  mt-3">
View all comments
  </button>

      </div>

    </div>


   }


    </>
  )
}
