import { useContext, useEffect, useState } from "react";

//import { BookImage, FaceSlightlySmiling } from "lucide-react";
import { userData } from "../../context/userDataContext";
import { useForm} from "react-hook-form";
//import EmojiPickerComponent from "../../EmojiPicker/EmojiPickerComponent";
import type { postCardI } from "../../../types/postCard";
import { UpdatePost } from "../../../services/postService";
import { BookImage, FaceSlightlySmiling } from "lucide-react";
import EmojiPickerComponent from "../../EmojiPicker/EmojiPickerComponent";
//import type { postCardI } from "../../../types/postCard";
//import { UpdatePost } from "../../../services/postService";

type PostEditProps = {
  setShowEdit: React.Dispatch<React.SetStateAction<boolean>>;
  post: postCardI
  refetchPost: () => Promise<void>;

};




export default function PostEdit({ refetchPost,  post,   setShowEdit }: PostEditProps ) {






 //
// const InputImg = useRef<HTMLInputElement>(null)
 //console.log(InputImg.current)
 //

//const [imagePreview, setImagePreview] = useState<string | null>(null);










    const context = useContext(userData);
    if (!context) return null;
    //const { MyData } = context;
//-----------------------------------------------------------------------//
  // emoji ==>   lib
  const [text, setText] = useState("");
  console.log(text)
  const [showEmoji, setShowEmoji] = useState(false);
//---------------------------------------------------------------------//
type UpdatePostFormValues = {
  body: string;
  image: FileList;
};

//const [Post, setPost] = useState<postCardI[]>([])
//const [isLoading, setIsLoading] = useState(true);


//---------------------------------------------------------------------------//
  //useForm
  const { register,handleSubmit,reset } = useForm<UpdatePostFormValues>({
  defaultValues: {
    body: post.body
  }})



 // const [comments, setComments] = useState<CommentUI[]>([])







//console.log(Post)

async function onSubmit(data: UpdatePostFormValues) {
  const formData = new FormData();

  formData.append("body", data.body);

  if (data.image?.[0]) {
    formData.append("image", data.image[0]);
  }



    try {
      const response = await UpdatePost(post._id, formData);

      console.log(response.data);
await refetchPost();

setShowEdit(false);
      

    } catch (error) {
      console.log(error);
    }













}

useEffect(() => {
  reset({
    body: post.body
  });
}, [post, reset]);







  return (
   <>

<div  className="mx-5">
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
  <div className="mt-3 flex gap-3  items-center ">

    <button
    type="button"
     className="bg-white text-black p-3 px-4 font-medium text-xl rounded-4xl flex px-5 py-2
   border border-slate-200  gap-2" onClick={  () =>  setShowEdit(false)}   >
     Cancel
    </button>
    <button   type="submit"

    className="bg-[#166FE5] text-white  font-bold text-xl rounded-4xl flex px-5 py-2  gap-2">
     Save
    </button>

  </div>

</div>
    </form>

</div>











   </>
  )
}
