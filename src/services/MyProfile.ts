import axios from "axios";


export async function MyProfile() {
  const data = await axios.get(`https://route-posts.routemisr.com/users/profile-data`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });





console.log(data);

  return data;
}