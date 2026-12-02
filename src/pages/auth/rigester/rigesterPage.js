import { AuthLayout, formik } from "../../../components/index.js"
import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"

const rigesterPage=()=>{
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
                         

                },
                {
                    label:"تکرار رمز عبور",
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
    <div class="rigester-page">
    ${AuthLayout({
            title:"ایجاد حساب کاربری",
            subTitle:"برای شروع، شماره تماس خود را وارد کنید تا حساب شما ساخته شود. ",
            rightText:"حساب کاربری دارید ؟  ",
            leftText:"وارد شوید ",
            formChildren : formik({inputData:inputData,className:"",buttonText:"ثبت نام" }) ,
            rightTextonClick:()=>{navigation("/auth/login")},
        }

       
    )}</div>
    `)

}
export default rigesterPage