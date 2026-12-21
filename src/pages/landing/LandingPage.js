import { categoriesGrid,landingBanerSlider, landingTizer, landingTizerTwo, MainPagesLayout, productjsonAll } from "../../components/index.js"
import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { useState } from "../../package/state/index.js"

injectStyle("./src/pages/landing/landingPage.css")

const LandingPage = () => {  
    // const [state, setState] = useState()
 
    return (MainPagesLayout({
        
        children:
            (html`
            <div class="landing-page">
            
                ${landingBanerSlider()}
                ${categoriesGrid({righttitle:"پرفروش ترین ها",lefttitle:"مشاهده بیشتر",sliderTitle:"شومیز"})}
                ${categoriesGrid({righttitle:"جدیدترین ها",lefttitle:"مشاهده بیشتر",sliderTitle:"شلوار"})}
                ${landingTizer()}
                ${categoriesGrid({righttitle:"هودی و سویشرت",lefttitle:"مشاهده بیشتر",sliderTitle:"هودی"})}
                ${categoriesGrid({righttitle:"پافر و کاپشن",lefttitle:"مشاهده بیشتر",sliderTitle:"تیشرت"})}
                ${landingTizerTwo()}
                ${categoriesGrid({righttitle:"پافر و کاپشن",lefttitle:"مشاهده بیشتر",sliderTitle:"کاپشن"})}
                ${categoriesGrid({righttitle:"شگفت انگیز ها",lefttitle:"مشاهده بیشتر",sliderTitle:"پیراهن"})}
            </div>
       `)
    }))
}
export default LandingPage