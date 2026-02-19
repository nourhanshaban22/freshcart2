"use client";
import { faShieldHalved, faSpinner, faStar, faTruckFast, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { faGoogle, faFacebook } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link';
import { zodResolver } from "@hookform/resolvers/zod"
import {SubmitHandler, useForm} from 'react-hook-form'
import {SignupSchema,SignupFormValues}  from '../../schema/signup.schema'
import { signupAction } from '../../server/signup.actions';
import { toast} from 'react-toastify'
import { useRouter } from 'next/navigation';
export default function SignupForm() {
 const router= useRouter();
  const {register , handleSubmit , formState:{errors, isSubmitting}, setError}= useForm<SignupFormValues>({
    defaultValues:{
       name: "",
    email:"",
    password:"",
    rePassword:"",
    phone:"",
    terms: false
    },
    resolver: zodResolver(SignupSchema),
  
    mode: "onTouched",
    reValidateMode: "onBlur",

  }) 
  const onSubmit: SubmitHandler<SignupFormValues> = async ( values) =>{
    // console.log(values)
    try{
    const response = await signupAction(values)
    console.log(response)
    if (response?.success){
      toast.success(response.message);
      setTimeout(()=>{
        router.push('/login')
        
      },2000)
    } else {
      if(response?.errors){
        Object.keys(response.errors).forEach((key)=>{
          setError(key as keyof SignupFormValues,{
            message: response.errors[key]
          })
        })
      }
    }
    }
    catch(error){
      toast.error("Failed to create account")
    }

  }
  return<>
   <div className='p-4 space-y-8 shadow-xl rounded-xl bg-white'>
      <div className='text-center'>
        <h2 className='text-3xl font-bold'>Create Your Account</h2>
        <p className='text-gray-600  mt-1'>Start your fresh journey with us today</p>
      </div>
      <div className='flex items-center gap-4 justify-center'>
        <button className='btn flex items-center justify-center gap-2 w-full bg-white border border-gray-400/50 hover:bg-gray-100'>
          <FontAwesomeIcon icon={faGoogle}  className='text-red-500'/>
          <span>Google</span>
        </button>
        <button className='btn flex items-center justify-center gap-2 w-full  bg-white border border-gray-400/50 hover:bg-gray-100 '>
         <FontAwesomeIcon icon={faFacebook} className='text-blue-500'/>
          <span>Facebook</span>
        </button>
      </div>
      <div className='relative w-full h-0.5 bg-gray-300/30 '>
        <span className='absolute bg-white px-4 left-1/2 top-1/2 -translate-1/2 '>or</span>
      </div>

      <form className='space-y-6' onSubmit={handleSubmit(onSubmit)}>
       <div className='name flex flex-col gap-1'>
         <label htmlFor="name">Name*</label>
        <input className='form-control' type="text" id="name"
        {...register("name")}
        placeholder='Ali' />
        {errors.name && <p className='text-red-500 text-sm mt-1/2'>{errors.name.message}</p>}
       </div>
       <div className='email flex flex-col gap-1'>
         <label htmlFor="email">Email*</label>
        <input className='form-control' type="email" id="email" 
        {...register("email")}
        placeholder='ali@example.com' />
        {errors.email && <p className='text-red-500 text-sm mt-1/2'>{errors.email.message}</p>}
       </div>
       <div className='phone flex flex-col gap-1'>
         <label htmlFor="phone">Phone*</label>
        <input className='form-control' type="tel" id="phone"
        {...register("phone")}
        placeholder='123-456-7890' />
        {errors.phone && <p className='text-red-500 text-sm mt-1/2'>{errors.phone.message}</p>}
       </div>
       <div className='password flex flex-col gap-1'>
         <label htmlFor="password">Password*</label>
        <input className='form-control' type="password" id="password" 
        {...register("password")}
        placeholder='Enter your password' />
        
          <div className='password-strength flex items-center gap-2'>
            <div className='bar w-full h-1 overflow-hidden bg-gray-300 rounded-full'>
               <div className='progress w-1/4 h-full bg-red-500 rounded-full'></div>
            </div>
          <span>week</span>
        </div>
        {errors.password ? 
        (<p className='text-red-500 text-sm mt-1/2'>{errors.password.message}</p>)
        :(<p className='text-sm -mt-2'>Must be at least 8 characters with numbers and symbols</p>)}
        
       </div>
       <div className='repassword flex flex-col gap-1'>
         <label htmlFor="repassword">Re-enter Password*</label>
        <input className='form-control' type="password" id="repassword" 
        {...register("rePassword")}
        placeholder='Re-enter your password' />
        {errors.rePassword && <p className='text-red-500 text-sm mt-1/2'>{errors.rePassword.message}</p>}
       </div>
       <div className='terms space-x-4 flex space-y-2 items-center'>
        <input type="checkbox" id="terms" 
        {...register("terms")}
        className=' accent-primary-600 size-4' />
         {errors.terms && <p className='text-red-500 text-sm mt-1/2'>{errors.terms.message}</p>}

        <label htmlFor="terms">I agree to the <Link href="/terms" className='text-primary-600'>Terms of Service</Link> and <Link href="/privacy-policy" className='text-primary-600'>Privacy Policy *</Link></label>
       </div>
       <button type="submit" disabled={isSubmitting} className='btn w-full flex items-center justify-center bg-primary-600 cursor-pointer disabled:cursor-not-allowed text-white gap-2 hover:bg-primary-700'>
        {
          isSubmitting ? 
          (<>
          <FontAwesomeIcon icon={faSpinner} spin />
        <span>Create My Account</span>
          </>) 
          : (<>
          <FontAwesomeIcon icon={faUserPlus} />
        <span>Create My Account</span>
          </>)
        }
       </button>
      </form>
      <p className='text-center py-5 border-t border-gray-300/50'>Already have an account? <Link href="/login" className='text-primary-600'>Sign In</Link></p>
    </div>
  </>
}
