import { useContext } from "react";
import { userData } from "../../components/context/userDataContext";
import { useOutletContext } from "react-router";
import PostsCard from "../../components/Post/PostsCard/PostsCard";
import type { postCardI } from "../../types/postCard";

type FeedContextType = {
  Post: postCardI[];
  refetchPost: () => Promise<void>;
};

export default function MyPosts() {
const { Post, refetchPost } = useOutletContext<FeedContextType>();





    const context = useContext(userData);

  if (!context) return null;

  const { MyData } = context;

console.log(MyData)



const myPosts = Post.filter(
  (post:any) => post.user._id === MyData?.id
);





  return (
  <>

{myPosts.map((post) => (
  <PostsCard
    key={post._id}
    post={post}
    refetchPost={refetchPost}
  />
))}




  </>
  )
}
