import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import {useNavigation } from "../../package/router/router.js"
import { CustomInput } from "../customInput/CustomInput.js"
import { iconComp } from "../IconComp/iconComp.js"
import { Logo } from "../logo/Logo.js"
import { appNavigation } from "../navigation/AppNavigation.js"

injectStyle("./src/components/app-header/appHeader.css")

export const AppHeader=()=>{  



    const clickHandler=()=>{
         const menuMobileItems=document.querySelector(".responsive-btn-menu-span");

         if (menuMobileItems){
            menuMobileItems.classList.toggle("show")
         }
   }


    const clickDarkModeHandler=()=>{
       document.body.classList.toggle("dark")      

           }
           
   const navigation= useNavigation()
    
    const navigationData=[
        {text:"صفحه اصلی", link:"/"},
        {text:"محصولات",link:"/product"},
        // {text:"مردانه",link:"/product-List"},
        // {text:"جدیدترین ها",link:"/product-List"},
        // {text:"فروش ویژه",link:"/product-List"},
    ]
    return(
    html`
    <div class="app-header">
      <div class="holder">
        <div class="top">
            <div class="logo-header">${Logo({})}</div>
            
           <button class="login-btn" onclick=${()=>navigation("/auth/login")}> ورود /ثبت نام</button>

         </div>
        <div class="bottom">
        <div class="responsive-mobile">
                    <button class="responsive-btn" onclick=${()=>clickHandler()} > <img src="./src/assets/icons/menu-line.svg" /></button>
                    <div class="responsive-btn-menu-span" >
                    <div class="responsive-btn-menu-span-landing" onclick=${()=>navigation("/")}>صفحه اصلی</div>
                    <div class="responsive-btn-menu-span-product" onclick=${()=>navigation("/product")}>محصولات</div>
             </div>
            </div>
        <div class="right">
            ${appNavigation({dataNavigation:navigationData})}
            
        </div>
        <div class="middel">
            
            
        </div>
        
        <div class="left">
        <button class="dark-mood-btn" onclick=${()=>clickDarkModeHandler()}><img src="./src/assets/icons/contrast-2-fill.svg" /></button>
        </div>
     </div>
     </div>
    </div>
    `
    )

}



//  <div class="search-header"> ${CustomInput({type:"text",placeholder:"نام لباس یا برند..."})}</div>
// ${iconComp({src:"./src/assets/icons/color.svg",onClick:clickDarkModeHandler(console.log("al")),size:"30"})}