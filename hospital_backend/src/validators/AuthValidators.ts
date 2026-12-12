import z from "zod";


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