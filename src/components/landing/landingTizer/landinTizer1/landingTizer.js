import { html } from "../../../../package/events/index.js"
import { injectStyle } from "../../../../package/inject-style/injectStyle.js"

injectStyle ("./src/components/landing/landingTizer/landinTizer1/landingTizer.css")
export const landingTizer=()=>{

return(html`
    
    <div class="landing-tizer">
    
            <div class="landing-tizer-right">
                    <div class="landing-tizer-right-top"><img src="./src/assets/photos/landing/imageBox/04.png" /></div>
                    <div class="landing-tizer-right-bottom"><img src="./src/assets/photos/landing/imageBox/05.jpg" /></div>       
            </div>
            <div class="landing-tizer-middel"><img src="./src/assets/photos/landing/imageBox/03.png" /></div>    

            <div class="landing-tizer-left">
                    <div class="landing-tizer-left-top"><img src="./src/assets/photos/landing/imageBox/01.png" /></div>
                    <div class="landing-tizer-left-bottom"><img src="./src/assets/photos/landing/imageBox/02.jpg" /></div>       
            </div>
    
    </div>
    
    
    
    `)


}