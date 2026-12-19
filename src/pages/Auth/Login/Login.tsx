//react-lucide icons
import { AtSign , KeyRound} from "lucide-react";
//hero ui components form inputs
import {Input ,Button, InputGroup, TextField,Alert} from "@heroui/react";
import axios from "axios";
//gravity-ui --icons
import {Eye, EyeSlash} from "@gravity-ui/icons";

import { zodResolver } from "@hookform/resolvers/zod";
// file libs ==>
import { loginSchema, type loginSchemaType } from "../../../libs/Schema/authSchema";
//
import {LoginUser}   from "../../../services/authService";

import  toast from 'react-hot-toast';
//form
import  {  useForm}  from "react-hook-form";
//hook useTate


import { useContext, useState } from "react";
import { authContext } from "../../../components/context/authContext.tsx";
import { useNavigate } from "react-router";





//------------------------------------------------------------------------//
export default function Login() {
const context = useContext(authContext);

if (!context) {
  throw new Error("AuthProvider is missing");
}


const    navigate  = useNavigate();
const { setToken } = context;
//show password  or hidden  ==hook useState
const [isVisible, setIsVisible] = useState(false);
//error hook
const [ErrorMeg, setErrorMeg] = useState("");
//success hook
const [SuccessMeg, setSuccessMeg] = useState("");
// useForm
  const {  register,handleSubmit, formState: { errors }} = useForm<loginSchemaType>({
  resolver: zodResolver(loginSchema),
  mode: "onChange",
  defaultValues: {
    email: "",
    password: "",
  },
});
//fn == send data


async function onSubmit(formData: loginSchemaType) {
  console.log(formData);

  setErrorMeg("");
  setSuccessMeg("");

  try {
    const response = await LoginUser(formData);
    const userToken = response.data.data.token;
    // 1. Show success message under the form
    setSuccessMeg(response.data.message);
    toast.success("You have logged in successfully", {
      duration: 2000,
    });

setTimeout(() => {
  localStorage.setItem("token", userToken);
  setToken(userToken);
  navigate("/app", { replace: true });
}, 2000);


  } catch (error: unknown) {

    if (axios.isAxiosError(error)) {
      setErrorMeg(
        error.response?.data?.message || error.message
      );
    } else {
      setErrorMeg("Something went wrong");
    }

    toast.error("Login failed!");
  }
}




//===============================================

  return (
   <>

<h1 className="font-extrabold text-2xl mt-4 mb-1 " >
  Log in to Route Posts
</h1>
<p className="secondary-text font-base text-lg mb-5">
  Log in and continue your social journey.
</p>
<form  onSubmit={handleSubmit(onSubmit)} >
  <div className="relative mt-3"id="email">
  <AtSign strokeWidth={1}  className="absolute top-5 ml-3  text-slate-500 font-bold "/>
      <Input id="input-type-email"    placeholder="Email address" type="email"
      {...register("email")}
  className={`w-full text-slate-700 pl-13 pr-3 py-3 text-lg mt-1
    !bg-slate-50  focus:!bg-white  hover:shadow-lg
  rounded-2xl border
  ${errors.email ? "!border-red-500" : "!border-slate-100"}

   focus-within:ring-0 focus-within:outline-none
  `}


  />
  {errors.email && ( <p className="text-red-600 mx-3 font-medium mt-1">  {errors.email.message}  </p>)}
  </div>
<TextField className="w-full mt-3 rounded-2xl">
  <InputGroup className={`w-full bg-slate-50 relative border border-slate-200 rounded-2xl
  ${errors.password ? "!border-red-500    focus:border-sky-700" : "!border-slate-100"}
    `}>

    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-5" />

    <InputGroup.Input
      type={isVisible ? "text" : "password"}
      {...register("password")}
      className={`bg-slate-50 w-full py-3 pl-13 ml-2

        `}
    />

    <InputGroup.Suffix className={`bg-slate-50 py-2    ${errors.password ? "!border-red-500" : "!border-slate-100"}    `}>
      <Button
        isIconOnly
            className={`bg-slate-100 text-slate-500 hover:bg-transparent shadow-none min-w-0 -my-3     ${errors.password? "!border-red-500" : "!border-slate-100"}   `}
        type="button"
        aria-label={isVisible ? "Hide password" : "Show password"}
        onPress={() => setIsVisible(!isVisible)}
      >
        {isVisible ? <Eye /> : <EyeSlash />}
      </Button>
    </InputGroup.Suffix>

  </InputGroup>
</TextField>

<button className="primary-bg text-white text-center font-bold w-full mt-5 rounded-2xl text-xl   p-4">

  Log in
</button>
<p className="primary-text mt-4 text-center font-medium text-lg cursor-pointer " >
  Forgot password?
</p>

{ErrorMeg && <Alert status="danger" className="bg-red-50  border border-red-200 shadow-md  ">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title className="font-bold text-md">incorrect email or password</Alert.Title>
        </Alert.Content>

      </Alert>

},

{SuccessMeg && <Alert status="success" className="bg-green-100 border border-green-200  ">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title className="font-bold text-md">Login successful!</Alert.Title>
        </Alert.Content>

      </Alert>

}











</form>

   </>
  )
}
