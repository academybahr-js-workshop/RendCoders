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
                ${categoriesGrid({righttitle:"پرفروش ترینها",lefttitle:"بیشتر",sliderTitle:"shomiz"})}
                ${categoriesGrid({righttitle:"پرفروش ترینها",lefttitle:"بیشتر",sliderTitle:"pafer"})}
                ${categoriesGrid({righttitle:"پرفروش ترینها",lefttitle:"بیشتر",sliderTitle:"capwoman"})}
                ${categoriesGrid({righttitle:"پرفروش ترینها",lefttitle:"بیشتر",sliderTitle:"shirt"})}
               ${categoriesGrid({righttitle:"پرفروش ترینها",lefttitle:"بیشتر",sliderTitle:"dress"})}

            </div>
       `)
    }))
}
export default LandingPage