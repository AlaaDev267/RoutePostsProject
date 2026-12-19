import axios from "axios";


export async function getSinglePost(id:string) {


  const data = await axios.get(`https://route-posts.routemisr.com/posts//${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });





console.log(data);

  return data;
}