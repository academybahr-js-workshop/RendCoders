import { html } from "../../package/events/index.js"
import {useNavigation } from "../../package/router/router.js"
import { CustomInput } from "../customInput/CustomInput.js"
import { Logo } from "../logo/Logo.js"
import { appNavigation } from "../navigation/AppNavigation.js"



export const AppHeader=()=>{    

    const navigation= useNavigation()
    
    const navigationData=[
        {text:"صفحه اصلی", link:"/"},
        {text:"زنانه",link:"/product-List"},
        {text:"مردانه",link:"/product-List"},
        {text:"جدیدترین ها",link:"/product-List"},
        {text:"فروش ویژه",link:"/product-List"},
    ]
    return(
    html`
    <div class="app-header">
      <div class="holder">
        <div class="top">
            <div class="logo-header">${Logo({})}</div>
         
          <div class="search-header"> ${CustomInput({type:"text",placeholder:"نام لباس یا برند..."})}</div>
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




