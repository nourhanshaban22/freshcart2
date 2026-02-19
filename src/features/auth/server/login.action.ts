"use server";
import { success } from 'zod';
import { LoginFormValues, loginSchema} from './../schema/login.schema';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';
export async function loginAction(values:LoginFormValues){
    const validationResult= loginSchema.safeParse(values)

    if(! validationResult.success){
        const errors:Record<string, string>={}

        validationResult.error.issues.forEach((issue)=>{
            const key=issue.path[0] as string;
            const message=issue.message

            if(! errors[key]){
                errors[key]=message
            }

        })


   return {
    success:false,
    message:"validation error",
    errors
   }

    }

    try {
        const {rememberMe, ...requstdata}=values
        const options:AxiosRequestConfig={
            url:'https://ecommerce.routemisr.com/api/v1/auth/signin',
            method:"POST",
            data:requstdata
        }

        const{data}= await axios.request(options)
        if(data.message =='success'){
             return{
             success:true,
             message:"user logged in successfully",
             data
        }
        }
         return {
           success:false,
             message:" logged failed",
         }
       



        
    } catch (error) {

       if(error instanceof AxiosError){
        const erorrmessage= error.response?.data.message
        if(erorrmessage == 'incorect email or password '){
           return{
             success:false,
            message:'wrong credentials',
            errors:{
                 password: 'incorect email or password '
                
            }
           }
        }
       }








         return {
           success:false,
             message:" logged failed",
         }
    }

}