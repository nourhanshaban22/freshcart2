
import LoginHero from '../component/login/LoginHero'
import LoginForm from '../component/login/LoginForm'

export default function LoginScreen() {
  return <>
  <main className='py-12'>
      <div className='container grid lg:grid-cols-2 lg:gap-12'>
      {/* left-side */}
     <LoginHero/>
      {/* right-side */}
     <LoginForm/>
     </div>
     </main>
  </>
}
