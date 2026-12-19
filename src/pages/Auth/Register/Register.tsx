//react-lucide icons
import { User ,AtSign , Users ,Calendar, KeyRound, CalendarRangeIcon} from "lucide-react";
//hero ui components form inputs
import {Input , ListBox, Select ,DateField ,Button, InputGroup, TextField,Spinner,Alert} from "@heroui/react";
//gravity-ui --icons
import {Eye, EyeSlash} from "@gravity-ui/icons";
//
import  toast from 'react-hot-toast';
//form
import  { useForm,Controller }  from "react-hook-form";
//hook useTate
import {useState} from "react";
//zod
import { zodResolver } from "@hookform/resolvers/zod";
// file libs ==>
import { registerSchema, type registerSchemaType } from "../../../libs/Schema/authSchema";
//
import {registerUser}   from "../../../services/authService";
//useNavigate ===hook in react router
import { useNavigate } from "react-router";

//-------------------------------------------------------------------------------------------//
//fn component register
export default function Register() {

//show password  or hidden  ==hook useState
const [isVisible, setIsVisible] = useState(false);
//error hook
const [ErrorMeg, setErrorMeg] = useState("");
//success hook
const [SuccessMeg, setSuccessMeg] = useState("");
//
const  navigate = useNavigate();





//useForm
const {register , handleSubmit, control,  formState: { errors ,isSubmitting}}= useForm<registerSchemaType>({
  resolver:zodResolver(registerSchema),
     mode: "onChange",
      defaultValues:{
  name: "",
  username:"",
  email: "",
  dateOfBirth: "",
  gender: "",
  password: "",
  rePassword: "",
   }

  }
);

//fn == send data
async function onSubmit(formData: registerSchemaType) {
  console.log(formData);
  setErrorMeg("");
  setSuccessMeg("");

  try {
    const response = await registerUser(formData)
    console.log(response);
    setSuccessMeg(response.data.message);
    toast.success('Successfully created!');
    const token = localStorage.getItem("token");
    console.log(token)
    //
    setTimeout(() => {
      navigate("/auth/login")

    }, 1500);




  } catch (error:any) {
   console.log(error.response);
   setErrorMeg(error.response.data.message);
   toast.error('Already created!');


  }
};

//-------------------------------------------------------------------------------------
  return (
 <>

<h3 className="font-extrabold  accent-text text-2xl mt-4">
  Create a new account
</h3>
<p className="text-slate-500 text-md font-medium mb-4">
  It is quick and easy.
</p>
<form  onSubmit={handleSubmit(onSubmit)}>

<div className="relative  items-center" id="fullName">

<User strokeWidth={1} className="absolute top-3 ml-3 text-slate-500 font-bold mt-1  " />

<Input aria-label="Name"  {...register("name")} placeholder="Full name"
className={`w-full bg-slate-50 text-slate-700 pl-13 pr-3 py-3 text-lg  hover:shadow-md focus:bg-white   rounded-2xl border-1 border-slate-100
  ${errors.name ? "!border-red-500" : "!border-slate-100"}
   focus-within:ring-0 focus-within:outline-none
   `}/>
{errors.name && ( <p className="text-red-600 mx-3 font-medium mt-1">  {errors.name.message}  </p>)}

</div>
<div className="relative" id="userName">
<AtSign strokeWidth={1}  className="absolute top-8 ml-3  text-slate-500 font-bold "/>
<Input aria-label="Name" {...register("username")}

 placeholder="Username(optional)"
className={`w-full bg-slate-50 text-slate-700 pl-13 pr-3 py-3 text-lg  mt-4  hover:shadow-md  focus:bg-white  rounded-2xl border border-slate-100"
  ${errors.name ? "!border-red-500" : "!border-slate-100"}

 focus-within:ring-0 focus-within:outline-none

 `}  />
{errors.username && ( <p className="text-red-600 mx-3 font-medium mt-1">  {errors.username.message}  </p>)}
</div>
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
<div className="mt-3 relative" id="gender">

   <Controller
    name="gender"
    control={control}
    render={({ field }) => (

      <Select
        className="w-full"
        placeholder="Select gender"
        variant="secondary"
        selectedKey={field.value}
        onSelectionChange={field.onChange}
      >

        <Select.Trigger
          className={`w-full bg-slate-50 text-slate-700 pl-13 pr-3 py-4 text-xl font-bold hover:shadow-md hover:bg-white rounded-2xl border border-slate-200
  ${errors.gender ? "!border-red-500" : "!border-slate-100"}

   focus-within:ring-0 focus-within:outline-none
            `}
        >

          <Users
            strokeWidth={1}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            size={20}
          />

          <Select.Value />
          <Select.Indicator />

        </Select.Trigger>

        <Select.Popover>
          <ListBox>

            <ListBox.Item id="female" textValue="Female">
              Female
              <ListBox.ItemIndicator />
            </ListBox.Item>

            <ListBox.Item id="male" textValue="Male">
              Male
              <ListBox.ItemIndicator />
            </ListBox.Item>

          </ListBox>
        </Select.Popover>

      </Select>
    )}
  />

  {errors.gender && (   <p className="text-red-600 mx-3 font-medium mt-1">    {errors.gender.message}   </p> )}

</div>
<Controller
  name="dateOfBirth"

  control={control}
  render={({ field }) => (
    <DateField   className="w-full mt-3"
      onChange={(value) => field.onChange(value?.toString() ?? "")}
    >
      <DateField.Group
        className={`w-full bg-slate-50 rounded-2xl border border-slate-200 py-6 px-2 hover:shadow-md
  ${errors.name ? "!border-red-500" : "!border-slate-100"}

          `}
      >
        <CalendarRangeIcon className="text-slate-300" />

        <DateField.Input className="text-lg">
          {(segment) => (
            <DateField.Segment
              segment={segment}
              className="text-slate-500"
            />
          )}
        </DateField.Input>

        <DateField.Suffix>
          <Calendar className="size-5 text-slate-500" />
        </DateField.Suffix>
      </DateField.Group>
    </DateField>
  )}
/>
  {errors.dateOfBirth && (   <p className="text-red-600 mx-3 font-medium mt-1">    {errors.dateOfBirth.message}   </p> )}
<TextField className="w-full mt-3 rounded-2xl">
  <InputGroup className={`w-full bg-slate-50 relative border border-slate-200 rounded-2xl
  ${errors.name ? "!border-red-500    focus:border-sky-700" : "!border-slate-100"}
    `}>

    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-5" />

    <InputGroup.Input
      type={isVisible ? "text" : "password"}
      {...register("password")}
      className={`bg-slate-50 w-full py-3 pl-13 ml-2

        `}
    />

    <InputGroup.Suffix className={`bg-slate-50 py-2    ${errors.name ? "!border-red-500" : "!border-slate-100"}    `}>
      <Button
        isIconOnly
            className={`bg-slate-100 text-slate-500 hover:bg-transparent shadow-none min-w-0 -my-3     ${errors.name ? "!border-red-500" : "!border-slate-100"}   `}
        type="button"
        aria-label={isVisible ? "Hide password" : "Show password"}
        onPress={() => setIsVisible(!isVisible)}
      >
        {isVisible ? <Eye /> : <EyeSlash />}
      </Button>
    </InputGroup.Suffix>

  </InputGroup>
</TextField>

{errors.password && (
  <p className="text-red-600 mx-3 mt-1">
    {errors.password.message}
  </p>
)}
<TextField className="w-full mt-3 rounded-2xl">
  <InputGroup className="w-full bg-slate-50 relative border border-slate-200 rounded-2xl">

    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 size-5" />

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
<button type="submit" className="w-full primary-bg text-center font-bold text-xl text-white rounded-xl p-4 mt-5 mb-3">
{isSubmitting ? <span className="flex gap-1 items-center justify-center">  Loading....<Spinner className="text-white text-center " />     </span>   : "Create New Account"}
</button>
{ErrorMeg && <Alert status="danger" className="bg-red-50 ">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title className="font-bold text-md">user already exists.</Alert.Title>
        </Alert.Content>

      </Alert>

},

{SuccessMeg && <Alert status="success" className="bg-green-100 ">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title className="font-bold text-md">user already exists.</Alert.Title>
        </Alert.Content>

      </Alert>

}


</form>






 </>
  )
}