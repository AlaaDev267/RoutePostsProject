import {  useState } from "react";
//import { getPostComments } from "../../../../services/Comments";
import type {  CommentUI} from "../../../../types/CommentPost";



type PostCommentProps = {

postId: string;
  comments: CommentUI[];
};




export default function PostComments({   comments }: PostCommentProps) {



//const [Comments, setComments] = useState<CommentPost[]>([])

const [countLikeComment, setCountLikeComment] = useState(0)



  function handleClick() {
    setCountLikeComment(1);
  }



//comments

//async function getComments(id:string) {

//try {
//  const {data} = await getPostComments(id)

  //  const Comments:CommentPost[]= data.data.comments;
 // console.log(Comments)
//  setComments(Comments)



//} catch (error) {
//  console.log(error)
//}

//}

//useEffect(() => {
//  getComments(postId);
//}, [postId]);


  return (
 <>
   <div className="px-4  ">
              {comments.map((comment) => (
                <div className="mt-6">


                <div key={comment._id} className="flex      gap-2">
                  <img
                    src={comment.commentCreator.photo}
                    alt={comment.content}
                    className="h-8 w-8  rounded-full object-cover"
                  />
                  <div className="bg-[#F0F2F5] text-sm font-semibold text-gray-900 rounded-2xl border border-slate-50 px-2 py-1 ">
      <h1 className="font-bold ">
                      {comment.commentCreator.name}
                    </h1>
                    <span className="text-[#98A4B5] text-semibold mr-2">
                      @{comment.commentCreator.username}
                    </span>
                    <span className="text-[#98A4B5]">
                      {comment.createdAt}
                    </span>



  <div className="min-w-0 flex-1">
                    <div className="rounded-2xl px-3 pb-2 pt-1">
                      <p className="text-sm font-semibold text-gray-900">
                        {comment.content}
                      </p>

                    </div>

                  <div>


                  </div>


                  </div>




                  </div>














                </div>
   <div className="mt-1 mx-9 flex gap-3 px-3 text-xs font-semibold text-[#90A1B9]">
     <span>{comment.createdAt}</span>

                      <button  onClick={handleClick} type="button" className="hover:underline">

                        Like <span>( {countLikeComment})</span>
                      </button>
                      <button type="button" className="hover:underline">
                        Reply
                      </button>

                    </div>



</div>



              ))}
            </div>


 </>
  )
}
