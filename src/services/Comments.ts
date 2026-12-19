import axios from "axios";


export async function getPostComments(id:string) {


  const data = await axios.get(`https://route-posts.routemisr.com/posts/${id}/comments`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  console.log(data);
  return data;
}



export async function CreateComment(id:string,formdata:FormData) {
  const data = await axios.post(`https://route-posts.routemisr.com/posts/${id}/comments`, formdata,{
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  console.log(data);
  return data;
}

