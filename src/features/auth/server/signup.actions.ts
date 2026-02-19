'use server'
import { success } from "zod";
import { SignupFormValues, SignupSchema }from "../schema/signup.schema"
import axios,{AxiosError, AxiosRequestConfig} from 'axios'
export async function signupAction(values: SignupFormValues) {
    const validationResult= SignupSchema.safeParse(values)
    console.log(validationResult)

   /////// validation failed
    if(! validationResult.success){
        const errors: Record<string ,string> ={};
        if(validationResult.error){
            validationResult.error.issues.forEach((issue)=>{
                const field=issue.path[0] as string
                const message=issue.message;
                ('password should contain at least 8 charactrers');

                if(!errors[field]){
                    errors[field] = message;
                }
            })
        }
        // هنا بقي خلصت وجمعت الايرورز ايعتلي انا كفرونت الايرورز وكمان رسالة انه فيلد
        return{
            success:false,
            message: 'validation failed',
            errors
        }

    }
////// validation passed وهبعت الداتا للسيرفر
    const {terms , ...requestbody}= values
    try{
 const options: AxiosRequestConfig ={
    url: 'https://ecommerce.routemisr.com/api/v1/auth/signup',
    method:'POST',
    data: requestbody

 }
 const {data} = await axios.request(options);
 console.log(data.data)

 if (data.message == 'success'){
    return{
        success: true,
        message:"Account created successfully",
        data:data.data
    }

 }
 return{
    success: false,
    message: data.message || "something went wrong"
 }
    }
    catch(error){
        if (error instanceof AxiosError){
            const errormessage= error.response?.data.message
            if(errormessage == 'Account Already Exists'){
                return {
                    success : false,
                    message: 'account is existe',
                    errors:{
                        email :'Account Already Exists '
                    }
                }
            }
            
        }
        return {
            success:false,
            message:"something went wrong, please try again later"
        }
       
    }
}


