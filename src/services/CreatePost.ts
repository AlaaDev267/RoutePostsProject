import axios from "axios";


export async function CreatePost(formdata:FormData) {


  const data = await axios.post(`https://route-posts.routemisr.com/posts`,formdata, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });





console.log(data);

  return data;
}