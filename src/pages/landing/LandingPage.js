import { categoriesGrid,landingBanerSlider, MainPagesLayout } from "../../components/index.js"
import { html } from "../../package/events/index.js"


const LandingPage = () => {
 
    return (MainPagesLayout({
        children:
            (html`
            <div class="landing-page">
                ${landingBanerSlider()}
                ${categoriesGrid({righttitle:"پرفروش ترینها",lefttitle:"بیشتر"})}
               
            </div>
       `)
    }))
}
export default LandingPage