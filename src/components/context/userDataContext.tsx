
import { createContext, useEffect, useState } from "react";
import type { MyProfileDataI } from "../../types/MyProfileData";
import { MyProfile } from "../../services/MyProfile";

type UserDataType = {
  MyData: MyProfileDataI | null;
  setMyData: React.Dispatch<    React.SetStateAction<MyProfileDataI | null> >;
};

// Create Context
export const userData = createContext<UserDataType | null>(null);

// Create Provider
export default function UserDataProvider({  children,}: { children: React.ReactNode;}) {
useEffect(() => {
  getMyProfile();
}, []);
  const [MyData, setMyData] = useState<MyProfileDataI | null>(null);
async function getMyProfile() {
 try {
  const {data} =  await MyProfile()

 const  MyProfileData:MyProfileDataI = data.data.user;
 console.log(MyProfileData)
console.log(MyData)
 setMyData(MyProfileData)
 //setPosts(posts);
// console.log(posts)


   } catch (error) {
    console.log(error)
  }
  }



  return (
    <userData.Provider value={{ MyData, setMyData }}>
      {children}
    </userData.Provider>
  );
}
