import { useDispatch } from "react-redux";
import { deletToken } from "../server/auth.action";
import { setAuthInfo } from "../store/auth.slice";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";


export default function useLogout() {
        const dispatch=useDispatch()
        const router=useRouter()
  const logout= async ()=>{
     await deletToken()

    dispatch(setAuthInfo({isAuthenticated:false , userInfo:null}))
    toast.success('User logout successfully')
    router.push('/login')
    router.refresh()
  }

  return {logout}
}
