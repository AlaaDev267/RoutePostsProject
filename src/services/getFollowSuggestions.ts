import axios from "axios"


export async function getFollowSuggestions(token:  string) {
  const friends = await axios.get(
    "https://route-posts.routemisr.com/users/suggestions",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        limit: 5,
      },
    }
  );

  return friends.data;
}