
import PostsCard from "../../components//Post/PostsCard/PostsCard.tsx";

//import { getNewsFeed } from "../../services/postService";
//import {  useState } from "react";
import type { postCardI } from "../../types/postCard";
import { useOutletContext } from "react-router";




type FeedContextType = {
  Post: postCardI[];
  refetchPost: () => Promise<void>;
};


export default function Feed(){



  const { Post, refetchPost } =
    useOutletContext<FeedContextType>();

  console.log("Post:", Post);














//const [posts, setPosts] = useState<postCardI[]>([]);



// limit posts (10)
//const [visiblePosts, setVisiblePosts] = useState(10);
// loading to show more posts
//const [isLoading, setIsLoading] = useState(false);

//const displayPosts = posts.slice(0, visiblePosts);

//useEffect(() => {
// async function getPost(){
  //  try {
 // const {data} =  await getNewsFeed()

 // const  posts:postCardI[] = data.data.posts;
 // console.log(posts)
//  setPosts(posts);
 // console.log(posts)


 //   } catch (error) {
   //   console.log(error)

  //  }finally{
 //     setIsLoading(false)
 //   }
 // }

 // getPost()


 //}, []);




  return (
    <>
    <div className=" bg-main">

{

  Post.map((post) => (
    <PostsCard key={post._id} post={post}
        refetchPost={refetchPost}   />
  ))

}





</div>




    </>
  )
}
