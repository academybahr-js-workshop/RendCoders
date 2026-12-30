import { categoriesGrid,landingBanerSlider, landingTizer, landingTizerTwo, MainPagesLayout, productjsonAll } from "../../components/index.js"
import { html } from "../../package/events/index.js"
import { useTranslations } from "../../package/i18n/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { useState } from "../../package/state/index.js"

injectStyle("./src/pages/landing/landingPage.css")

const LandingPage = () => {  
    // const [state, setState] = useState()
     const translateLanding=useTranslations("landing.minisliders") 
 
    return (MainPagesLayout({
        
        children:
            (html`
            <div class="landing-page">
            
                ${landingBanerSlider()}
                ${categoriesGrid({righttitle:translateLanding("titleOne"),lefttitle:translateLanding("showMore"),sliderTitle:"شومیز"})}
                ${categoriesGrid({righttitle:translateLanding("titleTwo"),lefttitle:translateLanding("showMore"),sliderTitle:"کلاه"})}
                ${landingTizer()}
                ${categoriesGrid({righttitle:translateLanding("titleThree"),lefttitle:translateLanding("showMore"),sliderTitle:"هودی"})}
                ${categoriesGrid({righttitle:translateLanding("titleFour"),lefttitle:translateLanding("showMore"),sliderTitle:"تیشرت"})}
                ${landingTizerTwo()}
                ${categoriesGrid({righttitle:translateLanding("titleFive"),lefttitle:translateLanding("showMore"),sliderTitle:"کاپشن"})}
                ${categoriesGrid({righttitle:translateLanding("titleSix"),lefttitle:translateLanding("showMore"),sliderTitle:"پیراهن"})}
            </div>
       `)
    }))
}
export default LandingPage