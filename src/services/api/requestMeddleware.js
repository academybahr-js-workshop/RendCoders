import { toast } from "../../package/toast/toast.js"

export const requestMeddleware=(next)=>{
    const token=localStorage.getItem("onlineshopAccessToken")
    const {error}=toast()
    if (token){
        next()
    }else{
      error("لطفا ابتدا وارد حساب کاربری خود شوید")
    }

}