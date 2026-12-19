
import axios from "axios";

export async function BookmarkSaved(_id:string) {
  const data = await axios.put(`https://route-posts.routemisr.com/posts/${_id}/bookmark`,{
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  console.log(data);
  return data;
}