// react hook form
import { useForm, type UseFormRegisterReturn} from "react-hook-form"
// hero ui
import {Button, Dropdown, Label} from "@heroui/react";
import {TextArea} from "@heroui/react";
// component

import type { postCardI } from "../../../../types/postCard.ts";
// icon form react lucide
import { BookImage, CircleX, FaceSlightlySmiling, SendHorizontal } from "lucide-react";

import { useEffect, useRef, useState } from "react";
import EmojiPickerComponent from "../../../EmojiPicker/EmojiPickerComponent.tsx";
import { CreateComment, getPostComments } from "../../../../services/Comments.ts";
import PostComments from "../PostComments/PostComments.tsx";



type Props = {
  postId: string;
};
//========================================================================================================//
   //component ==> CommentDetails  ==>  when click btn Comment show me more comments already created by anther users
   // and when create comment
  export default function CommentDetails({post, postId , }: {  post: postCardI;} & Props) {



useEffect(() => {
  async function fetchComments() {
    try {
      const response = await getPostComments(postId);

      setComments(response.data.data.comments);
    } catch (error) {
      console.log(error);
    }
  }

  fetchComments();
}, [postId]);








  // emoji ==>   lib
  const [text, setText] = useState("");
  console.log(text)
  const [showEmoji, setShowEmoji] = useState(false);
  //===========================================================//
 //
 const InputImg = useRef<HTMLInputElement>(null)
 //console.log(InputImg.current)
 //
 function ImgClick() {
  InputImg.current?.click()
 }
const [imagePreview, setImagePreview] = useState<string | null>(null);

 // This function handles the change event when the user selects an image.
// It accesses the selected file through the event target
// and gets the first selected file from the files array.
 function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0];
  if (file) {
    setImagePreview(URL.createObjectURL(file));
  }
 }
 //---------------------------------------------------------------------------------//
  //
  type CommentFormValues = {
  content: string;
 image: FileList;






  }

  type CommentUI = {
  content: string;
  imageSrc: string;
  _id: string;
  commentCreator: {
    _id: string;
    name: string;
    username: string;
    photo: string;
  };
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
  repliesCount: number;








};
//---------------------------------------------------------------------------//
  //useForm
  const { register,handleSubmit ,watch , reset} = useForm<CommentFormValues>()
  const content = watch("content") ?? "";
  const  imageRegister: UseFormRegisterReturn<"image"> = register("image")
  const [comments, setComments] = useState<CommentUI[]>([])



//----------------------------------------------------//
 //
async function onSubmit(data: CommentFormValues) {

  const formData = new FormData();

  formData.append("content", data.content);

  const image = data.image?.[0];

  if (image) {
    formData.append("image", image);
  }

  try {
   await CreateComment(postId, formData);
    const response = await getPostComments(postId);

    setComments(response.data.data.comments);
    reset();
    setImagePreview(null);
    console.log("Full response:", response);
    console.log("Returned data:", response.data.data);

  } catch (error) {
    console.log(error);
  }
}
//=============================================================================================
// fn == addComment
 //function addComment(newComment: CommentUI) {
 // setComments((prev) => [...prev, newComment]);

 //}










  {/* add comment by user
  const [userComment, setUserComment] = useState("")


  const ImgInput = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  function chooseFile() {
    ImgInput.current?.click();
  }
  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0];
  if (file) {
    setImage(URL.createObjectURL(file));
  }
  }

  async function handleSubmit() {

  const formData = new FormData();

  formData.append("content", userComment);

  if (imageFile) {
    formData.append("image", imageFile);
  }

 const response  =  await CreateComment(postId, formData);

setUserComment(response.data.data.comments);

}

  //fn ==> addComment
  function addComment() {
    console.log(userComment)
    console.log(ImgInput)

  }


function SubmitComment(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  console.log(userComment);
}


  addComment()
*/}
  return (
    <>

   <div className="bg-[#F7F8FA] py-4 rounded-b-2xl ">
    <div className=" block md:flex justify-between items-center bg-white px-3 py-3 mx-3 mb-5 rounded-2xl border border-slate-200" >

<div>
 <span className="font-bold text-lg mx-2" >
    Comments
 </span>
 <span className="bg-card rounded-full px-3 py-1">
  {post.commentsCount}
 </span>

</div>
<div >
      <Dropdown>
      <Button aria-label="Menu" className="bg-[#F8FAFC] text-[#395AA7] font-bold border border-slate-100" >
       Most relevant
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
          <Dropdown.Item id="new-file" textValue="New file">
            <Label>Most relevant</Label>
          </Dropdown.Item>
          <Dropdown.Item id="copy-link" textValue="Copy link">
            <Label> Newest</Label>
          </Dropdown.Item>

        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
</div>
</div>






















    <div id="commentsInPost">
      <PostComments    postId={postId}     comments={comments}   />


    </div>


    <div className="flex gap-2 items-center px-5 " id="createCommentByUser">
      <img id="user"  src={post.user.photo} className="rounded-3xl -mt-11 w-10"/>

      <div className="mt-5 ">
        <form   onSubmit={handleSubmit(onSubmit)} >


    <div className=" relative">

      <TextArea   {...register("content")}

      placeholder="Comment as Alaa....." className="rounded-2xl h-25 bg-[#F0F2F5] border border-slate-200      h-25 w-full sm:w-100 md:w-130 lg:w-140   text-black focus:bg-white    border hover:border-slate-100   resize-none "/>
    </div>
    <div className=" block md:flex justify-between  flex-wrap  items-center absolute -mt-12 px-3   md:w-130     "  >
<div className="flex  items-center   ">
  <div>
  <input       {...imageRegister}
  onChange={(e) => {
    imageRegister.onChange(e);
    handleImageChange(e);
  }}

  ref={(element) => {
    imageRegister.ref(element);
    InputImg.current = element;
  }}


     type="file" className="hidden"   accept="image/*"   />
  <BookImage   onClick={()=>ImgClick()}  size={35} strokeWidth={2} className="text-[#64758F] text-xl  hover:text-[#25A67D]   cursor-pointer hover:bg-slate-100 p-2 rounded-lg  "  />
  </div>

<FaceSlightlySmiling size={35} strokeWidth={2}  className="text-[#64758F] text-xl     hover:text-[#FE9A00] cursor-pointer hover:bg-slate-100 p-2 rounded-lg  "   onClick={() => setShowEmoji((prev) => !prev)} />
      {showEmoji && (
            <div className="absolute top-full left-0  mr-20 z-50 mt-4">
        <EmojiPickerComponent
          onSelect={(selectedEmoji) => {
            setText((prev) => prev + selectedEmoji);
          }}
        />
        </div>
      )}
</div>
<div >
  <button type="submit"    id="createComment"
  disabled={!content.trim()}
  className={`${
    content.trim()
      ? "bg-blue-600 cursor-pointer rounded-3xl text-white p-2"
      : "bg-[#9EC5FF] cursor-not-allowed rounded-3xl text-white p-2"
  }`}   >
     <SendHorizontal size={16} />
  </button>
</div>




    </div>
    {imagePreview &&(
    <div className="mt-5 bg-[#F0F2F5] border border-slate-200  p-2  relative  rounded-2xl  w-[150px]">
<CircleX size={28}    onClick={()=> setImagePreview(null)  }  strokeWidth={1.5} className="absolute  left-32   -mt-4  cursor-pointer text-black     " />


      <img
        src={imagePreview}
        alt="Preview"
        className="w-32 h-32 object-cover rounded-xl"
      />

    </div>


    )}
        </form>
      </div>




</div>




</div>




   </>
  )}
