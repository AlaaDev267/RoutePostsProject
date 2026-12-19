import axios from "axios";


export async function getNewsFeed() {


  const data = await axios.get(`https://route-posts.routemisr.com/posts`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });





console.log(data);

  return data;
}
//-------------------------------------------------------------------------------------//
   //UpdatePost
export async function UpdatePost(id:string,formdata:FormData) {
  const data = await axios.put(`https://route-posts.routemisr.com/posts/${id}`,formdata, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });





console.log(data);

  return data;
}




//-------------------------------------------------------------------------------------//
   //DeletePost
export async function DeletePost(id:string) {
  const data = await axios.delete(`https://route-posts.routemisr.com/posts/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  console.log(data);
  return data;
}





//-------------------------------------------------------------------------------------//
   //UpdatePost
export async function LikeAndUnLike(id:string) {
  const data = await axios.put(`https://route-posts.routemisr.com/posts//${id}/like`,null, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });





console.log(data);

  return data;
}
