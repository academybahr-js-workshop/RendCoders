import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import {useNavigation } from "../../package/router/router.js"
import { CustomInput } from "../customInput/CustomInput.js"
import { Logo } from "../logo/Logo.js"
import { appNavigation } from "../navigation/AppNavigation.js"

injectStyle("./src/components/app-header/appHeader.css")

export const AppHeader=()=>{    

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
        
        <div class="right">
            ${appNavigation({dataNavigation:navigationData})}
        </div>
        <div class="left"></div>
     </div>
     </div>
    </div>
    `
    )

}



//  <div class="search-header"> ${CustomInput({type:"text",placeholder:"نام لباس یا برند..."})}</div>
