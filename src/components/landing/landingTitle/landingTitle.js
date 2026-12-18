import { injectStyle } from "../../../package/inject-style/injectStyle.js"

injectStyle("./src/components/landing/landingTitle/landingTitle.css")

export const landingTitle=({rightTitle,leftTitle})=>{

return(`
    
    <div class="landing-title">
        <div class="landing-title-right"><img src="./src/assets/icons/Frame.png" />
      <div class="landing-title-right-p"><p>${rightTitle}</p></div>
        </div>
        <div class="landing-title-border"><img src="./src/assets/icons/Rectangle.png" /></div>
        <div class="landing-title-left">
        <p>${leftTitle}</p> <img src="./src/assets/icons/arrow-left-s-line.svg" />
        </div>
    </div>
    
    `)


}