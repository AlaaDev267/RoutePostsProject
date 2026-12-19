import axios from "axios";
import type { registerSchemaType } from "../libs/Schema/authSchema";
import type { loginSchemaType } from "../libs/Schema/authSchema";



//registerUser == to create account and send data to backend
export async function registerUser(formData:registerSchemaType){
  //post data to backend
  const data = await axios.post(`https://route-posts.routemisr.com/users/signup`,formData)

console.log(data);
console.log(data.data);

  return data

 };



 //LoginUser
export async function LoginUser(formData:loginSchemaType){
  //post data to backend
  const response = await axios.post(`https://route-posts.routemisr.com/users/signIn`,formData)

  console.log("Full Response:", response);
  console.log("Response Data:", response.data);
  return response


 };