import { categoriesGrid,landingBanerSlider, MainPagesLayout, productjsonAll } from "../../components/index.js"
import { html } from "../../package/events/index.js"
import { useState } from "../../package/state/index.js"


const LandingPage = () => {  
    // const [state, setState] = useState()
 
    return (MainPagesLayout({
        
        children:
            (html`
            <div class="landing-page">
                ${landingBanerSlider()}
                ${categoriesGrid({righttitle:"پرفروش ترین ها",lefttitle:"مشاهده بیشتر",sliderTitle:"shomiz"})}
                ${categoriesGrid({righttitle:"پافر و کاپشن",lefttitle:"مشاهده بیشتر",sliderTitle:"pafer"})}
                ${categoriesGrid({righttitle:"جدید ترین ها",lefttitle:"مشاهده بیشتر",sliderTitle:"capwoman"})}
                ${categoriesGrid({righttitle:"تیشرت و پیراهن",lefttitle:"مشاهده بیشتر",sliderTitle:"shirt"})}
               ${categoriesGrid({righttitle:"جدیدترین ها",lefttitle:"مشاهده بیشتر",sliderTitle:"dress"})}

            </div>
       `)
    }))
}
export default LandingPage