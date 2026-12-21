import { AuthLayout, formik } from "../../../components/index.js"
import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"
import { loginApiHandler } from "../../../services/api/auth.api.js"
import { http } from "../../../services/interceptor/index.js"

 const loginPage=()=>{
    const navigation=useNavigation()
       const inputData=[
                {
                    label:"ایمیل یا شماره تماس",
                    containerWidth:"100%",
                    name:"emailOrPhoneNumber",  
                    placeholder:"ایمیل یا شماره تماس خود را وارد کنید",
                    type:"text",
                    errorData:{
                        regex:/^([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|(\+98|0)?9\d{15})$/,
                       message:"لطفا ایمیل یا شماره را به درستی وارد کنید"
                    },
                    leftIcon:"./src/assets/icons/email.svg",
                    rightIcon:"",
                      

                },

                {
                    label:"رمز عبور",
                    containerWidth:"100%",
                    name:"password",  
                    placeholder:"رمز عبور خود را وارد کنید",
                    type:"password",
                     errorData:{
                        regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^_-])[A-Za-z\d@$!%*?&#^_-]{8,}$/,
                        message:"لطفا رمز عبور را وارد کنید"
                    },
                    leftIcon:"./src/assets/icons/password.svg",
                    rightIcon:"./src/assets/icons/eye.svg",
                         

                }

                ] 


    const submitHandler=(formData)=>{
    // console.log("formData==>",formData)
       loginApiHandler(formData)

    // const userData=JSON.parse(localStorage.getItem("onlineShopInitialDatabase"))
    //  const userList=http.get("/users/2")
    //  console.log("userList==>",userList)
    // http.post("/users")
    }

    return(html`
    ${AuthLayout({
        title:"ورود به حساب کاربری",
        subTitle:"برای ورود به حساب کاربری مشخصات خود را وارد کنید",
        rightText:"تازه وارد هستید؟ ",
        leftText:" ایجاد حساب کاربری",
        formChildren : formik({inputData:inputData,className:"",buttonText:"ورود به حساب کاربری" , onsubmit:(formData)=>{submitHandler(formData)}}) ,
        rightTextonClick:()=>{navigation("/auth/rigester")}
        
    })} 



    `)}
export default loginPage