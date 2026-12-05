import { AuthLayout, formik } from "../../../components/index.js"
import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"

const rigesterPage=()=>{
const navigation=useNavigation()
    const inputData=[
                {
                    label:"ایمیل یا شماره تماس",
                    containerWidth:"100%",
                    name:"email",  
                    placeholder:"ایمیل یا شماره تماس خود را وارد کنید",
                    type:"email",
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
                         

                },
                {
                    label:"تکرار رمز عبور",
                    containerWidth:"100%",
                    name:"repeatpassword",  
                    placeholder:"رمز عبور خود را وارد کنید",
                    type:"password",
                    errorData:{
                         regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^_-])[A-Za-z\d@$!%*?&#^_-]{8,}$/,
                        message:"لطفا رمز عبور را به درستی وارد کنید"
                    },
                    leftIcon:"./src/assets/icons/password.svg",
                    rightIcon:"./src/assets/icons/eye.svg",
                         

                }

                ] 
const submitHandler=(formData)=>{
console.log("formData==>",formData)                 
}

return(html`
    <div class="rigester-page">
    ${AuthLayout({
            title:"ایجاد حساب کاربری",
            subTitle:"برای شروع، شماره تماس خود را وارد کنید تا حساب شما ساخته شود. ",
            rightText:"حساب کاربری دارید ؟  ",
            leftText:"وارد شوید ",
            formChildren : formik({inputData:inputData,className:"",buttonText:"ثبت نام" ,onsubmit:(formData)=>{submitHandler(formData)}}) ,
            rightTextonClick:()=>{navigation("/auth/login")},
        }

       
    )}</div>
    `)

}
export default rigesterPage