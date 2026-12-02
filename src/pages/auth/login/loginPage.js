import { AuthLayout, customBtn, CustomInput, formik } from "../../../components/index.js"
import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"

 const loginPage=()=>{
    const navigation=useNavigation()
   const inputData=[
                {
                    label:"ایمیل یا شماره تماس",
                    containerWidth:"100%",
                    name:"emaillog",  
                    placeholder:"ایمیل یا شماره تماس خود را وارد کنید",
                    type:"email",
                    errorMessage:"please enter your email",
                    leftIcon:"./src/assets/icons/email.svg",
                    rightIcon:"./src/assets/icons/eye.svg",
                        

                },

                {
                    label:"رمز عبور",
                    containerWidth:"100%",
                    name:"passwordlog",  
                    placeholder:"رمز عبور خود را وارد کنید",
                    type:"password",
                    errorMessage:"please enter your password",
                    leftIcon:"./src/assets/icons/password.svg",
                    rightIcon:"./src/assets/icons/eye.svg",
                         

                }

                ] 

 return(html`
   ${AuthLayout({
    title:"ورود به حساب کاربری",
    subTitle:"برای ورود به حساب کاربری مشخصات خود را وارد کنید",
    rightText:"تازه وارد هستید؟ ",
    leftText:" ایجاد حساب کاربری",
    formChildren : formik({inputData:inputData,className:"",buttonText:"ورود به حساب کاربری" }) ,
   rightTextonClick:()=>{navigation("/auth/rigester")}
     
})} 



`)}
export default loginPage