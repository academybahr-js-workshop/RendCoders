import { injectStyle } from "../../../package/inject-style/injectStyle.js"

injectStyle("./src/components/landing/landingTitle/landingTitle.css")

export const landingTitle=({rightTitle,leftTitle})=>{

return(`
    
    <div class="landing-title">
        <div class="landing-title-right">
       <p> ${rightTitle}</p>
        </div>
        <div class="landing-title-border"></div>
        <div class="landing-title-left">
        <p>${leftTitle}</p>
        </div>
    </div>
    
    `)


}