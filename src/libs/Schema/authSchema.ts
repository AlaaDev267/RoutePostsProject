import { z } from "zod";

        //
export const registerSchema = z.object({

  name: z.string().nonempty("Name is Required").min(2, "Name must be at least 2 characters").max(12,"Name Must not exceed 12 characters"),
  username: z.string().refine((value) => value === "" ||
        (
        value.length >= 3 &&
        value.length <= 30 &&
        /[a-z]/.test(value) &&
        /[0-9]/.test(value) &&
        /_/.test(value) &&
        /^[a-z0-9_]+$/.test(value)
      ),
    {
      message: "Username must be 3-30 chars (a-z, 0-9, _)."
    }
  ),
  email: z.string().nonempty("Email is required").email("Please enter a valid email address"),
  gender: z.string().nonempty("Gender is required."),
  dateOfBirth: z.string().nonempty("Date of birth is required.").refine((date) => {
    const currentYear = new Date().getFullYear()
    const userYear = new Date(date).getFullYear()
    const age = currentYear - userYear
    return age >= 18
  } ,{error:"Age Must be above 18"}),

  password: z.string().min(8,"Password must include uppercase, lowercase, number, and special character.").regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
   "Password must include uppercase, lowercase, number, and special character."
   ),
  rePassword: z.string().nonempty("Please confirm your password"),

}).refine((data) => data.password == data.rePassword ,{
  path:["rePassword"],
  error:"Passwords do not match."
})
export type registerSchemaType =z.infer<typeof registerSchema>;
//==========================================================================
         //
export const loginSchema = z.object({
  email: z.string().nonempty("Email is required").email("Please enter a valid email address"),
  password: z.string().min(8,"Password must include uppercase, lowercase, number, and special character.").regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
   "Password must include uppercase, lowercase, number, and special character."
   ),
})
export type loginSchemaType =z.infer<typeof loginSchema>;