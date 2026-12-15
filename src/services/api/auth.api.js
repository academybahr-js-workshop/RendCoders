import { useNavigation } from "../../package/router/router.js"
import { toast } from "../../package/toast/toast.js"
import { tokeGenerator } from "../../package/token-generator/tokeGenerator.js"
import { http } from "../interceptor/index.js"

const {success, error }=toast()

export const registerApiHandler=(data)=>{
    const users=http.get("/users")
    
    const navigation=useNavigation()
    const findUser=users.find(user => user.emailOrPhoneNumber==data.emailOrPhoneNumber)
 if(findUser){
    error("کاربر بااین شماره همراه یا ایمیل وجود دارد")
    navigation("/auth/login")

}else{
    http.post("/users",data)
    success("ثبت نام با موفقیت انجام شد")
    const token=tokeGenerator()
    localStorage.setItem("onlineshopAccessToken",token)
    navigation("/")
 }

}

export const loginApiHandler=(data)=>{

     const navigation=useNavigation()
     const users=http.get("/users")

      if (!data || !data.emailOrPhoneNumber || !data.password){
       error("لطفا ایمیل  خود را وارد کنید")
       return
     }

     const findUser=users.find(user => user.emailOrPhoneNumber == data.emailOrPhoneNumber)

     if(findUser){
        const validationPassword=findUser.password == data.password ?true : false
        if (validationPassword){
            success("به حساب کاربری خود خوش آمدید")
            navigation("/")
            const token=tokeGenerator()
            console.log("token==>",token)
            localStorage.setItem("onlineshopAccessToken",token)
        }else{
            error("پسورد اشتباه است")
             }
        
    }else{
            error("کاربری با این شماره همراه یا ایمیل وجود ندارد لطفا ابتدا ثبت نام کنید")
            navigation("/auth/rigester")

    }
}
