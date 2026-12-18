import { html } from "../../../../package/events/index.js"
import { injectStyle } from "../../../../package/inject-style/injectStyle.js"
import { useNavigation } from "../../../../package/router/router.js"
import { customBtn } from "../../../customBtn/customBtn.js"


injectStyle("./src/components/landing/landingTizer/landingTizer2/landingTizerTwo.css")

export const landingTizerTwo=()=>{

 const navigation=useNavigation()

return(html`
    
    <div class="landing-tizer-two">
    
          <div class="landing-tizer-two-right">
            <img src="./src/assets/photos/landing/imageBox/06.png" />
          </div>
                       

         <div class="landing-tizer-two-left">
            <span>استایل خودت رو پیدا کن و با اعتماد به‌نفس بدرخش.</span>
            <p>ما جدیدترین مدل‌های زنانه و مردانه رو با ترکیبی از طراحی مد روز، متریال باکیفیت و راحتی بی‌نظیر برات آماده کردیم. با هر لباسی که انتخاب می‌کنی، جلوه‌ای تازه از خودت رو نشون بده چون مد یعنی اینکه خودت باشی، اما با استایل!</p>   
           ${customBtn({type:"submit",classname:"landing-tizer-two-left-btn",text:"مشاهده محصولات", onclick:()=>navigation("/product")})}
       
          </div>
          
    
    </div>
    
    
    
    `)


}