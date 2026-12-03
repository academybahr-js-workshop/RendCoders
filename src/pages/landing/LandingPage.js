import { creatProductCard, customBtn, landingBanerSlider, landingProductSlider, MainPagesLayout } from "../../components/index.js"
import { html } from "../../package/events/index.js"


const LandingPage = () => {
 
    return (MainPagesLayout({
        children:
            (html`
            <div class="landing-page">
                ${landingBanerSlider()}
               ${landingProductSlider()}
               
            </div>
       `)
    }))
}
export default LandingPage