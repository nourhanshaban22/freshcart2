import {z} from 'zod';
export const SignupSchema=z.object({
    name:z.string()
    .nonempty("name is required")
    .min(3,'Name must be at least 3 characters long')
    .max(25,'Name must be at most 25 characters long'),
   email: z.string().nonempty("email is required").pipe(z.email("invalid email address" )),
    password:z.string().nonempty("password is required").min(8,'Password must be at least 8 characters long').regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
    phone:z.string().nonempty("phone is required").regex(/^(\+2)?01[0125][0-9]{8}$/,'Invalid phone number'),
    rePassword:z.string().nonempty('repassword is required'),
    terms:z.boolean().refine((value) =>(value == true),{
    message: 'You must agree to the terms and conditions'
    })
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"],
});
export type SignupFormValues=z.infer <typeof SignupSchema>;