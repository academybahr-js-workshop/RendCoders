import { landingLargSlider, landingTitle, MainPagesLayout } from "../../components/index.js"


const LandingPage = () => {

    return (MainPagesLayout({
        children:
            (`
            <div class="landing-page">
                ${landingLargSlider()}
                <div class="landing-page-mini-slider">
                ${landingTitle({ rightTitle: "پرفروش ترین ها", leftTitle: "مشاهده بیشتر" })}
                </div>
            </div>
       `)
    }))
}
export default LandingPage