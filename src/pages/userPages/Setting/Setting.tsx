
import { KeyRound } from "lucide-react";
import { useState } from "react";



//hero ui components form inputs
import { Button, InputGroup, Label, TextField} from "@heroui/react";
//gravity-ui --icons
import {Eye, EyeSlash} from "@gravity-ui/icons";
import {  type registerSchemaType } from "../../../libs/Schema/authSchema";
import { useForm } from "react-hook-form";
//






export default function Setting() {

//show password  or hidden  ==hook useState
const [isVisible, setIsVisible] = useState(false);

//useForm
const {register , formState: { errors ,isSubmitting}}= useForm<registerSchemaType>({

     mode: "onChange",
      defaultValues:{

   }

  }
);




  return (
<>
<div
  className="
    bg-white rounded-xl p-8 mt-10
    w-[calc(100%-2rem)] mx-auto
    md:w-[calc(100%-3rem)]
    lg:w-[840px]
    border-2 border-slate-200 shadow-lg
  "
  id="change-password-card"
>
  <div className=" block md:flex gap-4">
<div className="bg-card text-blue-500 w-[50px] h-[50px] rounded-3xl px-3 py-3 mb-3">
<KeyRound size={26} strokeWidth={2.5} />


  </div>

 <div className="mb-3">
     <h2 className="font-bold text-2xl -mt-1 mb-2">
      Change Password
    </h2>
    <p className="text-accent">
    Keep your account secure by using a strong password.
    </p>

 </div>
  </div>
  <form id="change-password" className="mt-5 ">
      <Label htmlFor="password" className="font-bold text-lg">
        Current password
      </Label>
<TextField className="w-full mt-3 rounded-2xl mb-3">
  <InputGroup className={`w-full bg-slate-50 border border-slate-100 rounded-2xl
  ${errors.password ? "!border-red-500    focus:border-sky-700" : "!border-slate-100"}
    `}  >

    <InputGroup.Input
      placeholder="Enter Current password"
      type={isVisible ? "text" : "password"}
      {...register("password")}
      className={`bg-slate-50 w-full py-4 pl-5 ml-2

        `}
    />

    <InputGroup.Suffix className={`bg-slate-50 py-2    ${errors.password? "!border-red-500" : "!border-slate-100"}    `}>
      <Button
        isIconOnly
            className={`bg-slate-100 text-slate-500 hover:bg-transparent shadow-none min-w-0 -my-3     ${errors.password? "!border-red-500" : "!border-slate-100"}   `}
        type="button"
        aria-label={isVisible ? "Hide password" : "Show password"}
        onPress={() => setIsVisible(!isVisible)}
      >
        {isVisible ? <Eye/> : <EyeSlash />}
      </Button>
    </InputGroup.Suffix>

  </InputGroup>
</TextField>

{errors.password && (
  <p className="text-red-600 mx-3 mt-1">
    {errors.password.message}
  </p>
)}

  <Label  htmlFor="password" className="font-bold text-lg ">
New password
      </Label>
<TextField className="w-full mt-2 rounded-2xl mb-3">
  <InputGroup className="w-full bg-slate-50 relative border border-slate-200 rounded-2xl">

    <InputGroup.Input
      type={isVisible ? "text" : "password"}
      {...register("rePassword")}

      className="bg-slate-50 w-full py-3 pl-13"
    />

    <InputGroup.Suffix className="bg-slate-50 py-2">
      <Button
        isIconOnly
      className="bg-slate-100 text-slate-500 hover:bg-transparent shadow-none min-w-0"
        type="button"
        onPress={() => setIsVisible(!isVisible)}
      >
        {isVisible ? <Eye /> : <EyeSlash className="" />}
      </Button>
    </InputGroup.Suffix>

  </InputGroup>
</TextField>

{errors.rePassword && (
  <p className="text-red-600 mx-3 mt-1">
    {errors.rePassword.message}
  </p>
)}

 <Label  htmlFor="password" className="font-bold text-lg ">
Confirm new password
      </Label>
<TextField className="w-full mt-2 rounded-2xl">
  <InputGroup className="w-full bg-slate-50 relative border border-slate-200 rounded-2xl">

    <InputGroup.Input
      type={isVisible ? "text" : "password"}
      {...register("rePassword")}

      className="bg-slate-50 w-full py-3 pl-13"
    />

    <InputGroup.Suffix className="bg-slate-50 py-2">
      <Button
        isIconOnly
      className="bg-slate-100 text-slate-500 hover:bg-transparent shadow-none min-w-0"
        type="button"
        onPress={() => setIsVisible(!isVisible)}
      >
        {isVisible ? <Eye /> : <EyeSlash className="" />}
      </Button>
    </InputGroup.Suffix>

  </InputGroup>
</TextField>

{errors.rePassword && (
  <p className="text-red-600 mx-3 mt-1">
    {errors.rePassword.message}
  </p>
)}









<button type="submit" className="w-full bg-blue-400 text-center font-bold text-xl text-white rounded-xl p-3 mt-8 mb-3  cursor-not-allowed  ">
Update password...  {isSubmitting}
</button>
  </form>

</div>




    </>
  )
}
