
import SingupHero from '../component/signup/SingupHero';
import SignupForm from '../component/signup/SignupForm';
export default function SignupScreen(){
    return <>
    <main className='py-12'>
    <div className='container grid lg:grid-cols-2 lg:gap-12'>
    {/* left-side */}
    <SingupHero/>
    {/* right-side */}
    <SignupForm/>
   </div>
   </main>
    </>
}