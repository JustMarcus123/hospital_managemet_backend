import z from "zod";
import { UserRegisterRole } from "../enum/Roles";


export const RegisterSchema = z.object({
    fullName: z.string().trim().min(2).max(80),
    email: z.string().trim().toLowerCase(),
    organization:z.string().trim(),
    role:z.string().trim().toLowerCase(),
    password:z.string().min(8,"Password must be at least 8 characters").regex(/[A-Za-z]/, 'Password needs a letter').regex(/[0-9]/, 'Password needs a number'),
    confirmPassword:z.string().min(1,"Please confirm your password")
})

.refine((data) => data.password === data.confirmPassword, {
    error: "Passwords don't match",
    path: ["confirm"], // path of error
  });




  export type RegisterInput = z.infer<typeof RegisterSchema>


  
export const LoginSchema = z.object({
     email: z.string().trim().toLowerCase(),
      password:z.string().min(8,"Password must be at least 8 characters").regex(/[A-Za-z]/, 'Password needs a letter').regex(/[0-9]/, 'Password needs a number'),

})


export type LoginInput = z.infer<typeof LoginSchema>


//user register by admin
export const USER_ROLES = [
  "Administrator",
  "Doctor",
  "Nurse",
  "Receptionist",
  "Pharmacist",
  "Accountant",
  "HR Manager",
] as const;

export const useRegisterSchema = z
  .object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().toLowerCase(),
    phone: z.string().trim(),
    role: z.enum(USER_ROLES),
    department: z.string().trim(),
    status: z.string().trim(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Za-z]/, "Password needs a letter")
      .regex(/[0-9]/, "Password needs a number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type userRegisterInput = z.infer<typeof useRegisterSchema>;



// employee creation
export const EmployeeRegisterSchema = z.object({

  fullName:z.string().trim().min(2).max(100),
  gender:z.string().trim(),
  dateOfBirth:z.string().trim(),
  email:z.string().trim(),
  phone: z.string().trim(),
  address: z.string().trim(),
  city: z.string().trim(),
  department: z.string().trim(),
  designation:z.string().trim(),
  employmentType:z.string().trim(),
  joiningDate: z.string().trim(),
  reportingManager:z.string().trim(),
  salary: z.string().trim(),
  workShift: z.string().trim(),
  emergencyName:z.string().trim(),
  emergencyPhone:z.string().trim(),
  emergencyRelation:z.string().trim(),
})

export type EmployeeInputType = z.infer<typeof EmployeeRegisterSchema>