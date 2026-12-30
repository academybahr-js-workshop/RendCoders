import { html } from "../../../../package/events/index.js"
import { useTranslations } from "../../../../package/i18n/index.js"
import { injectStyle } from "../../../../package/inject-style/injectStyle.js"
import { useNavigation } from "../../../../package/router/router.js"
import { customBtn } from "../../../customBtn/customBtn.js"


injectStyle("./src/components/landing/landingTizer/landingTizer2/landingTizerTwo.css")

export const landingTizerTwo=()=>{

 const navigation=useNavigation()
      const translateTizer=useTranslations("landing.tizer") 

return(html`
    
    <div class="landing-tizer-two">
    
          <div class="landing-tizer-two-right">
            <img src="./src/assets/photos/landing/imageBox/06.png" />
          </div>
                       

         <div class="landing-tizer-two-left">
            <span>${translateTizer("span")}</span>
            <p>${translateTizer("p")} </p>   
           ${customBtn({type:"submit",classname:"landing-tizer-two-left-btn",text:translateTizer("textBtnTizer"), onclick:()=>navigation("/product")})}
       
          </div>
          
    
    </div>
    
    
    
    `)


}