
import { injectStyle } from "../../../package/inject-style/injectStyle.js"
import { AppSlider, AppSliderItem } from "../../../package/slider/AppSlider.js"

injectStyle("./src/components/landing/landingBanerSlider/landingBanerSlider.css")

export const landingBanerSlider= ()=>{

    const largSliderData=[
        {id:1, image:"./src/assets/photos/landing/image-slider/02.png"},
        {id:2, image:"./src/assets/photos/landing/image-slider/01.png"},
        {id:3, image:"./src/assets/photos/landing/image-slider/03.png"},
    
    ]
return(`
    
    <div class="landing-larg-slider">
    <button class="landing-larg-slider-right-btn">></button>
    <button class="landing-larg-slider-left-btn"><</button>
    ${AppSlider({
       sliderName:"landing-larg-slider",
       children:largSliderData.map((item)=>{
           return AppSliderItem({
                children: `<img src="${item.image}"/>`, 
                cardWidth:"100%",       
            })
       }).join(""),
       leftBtnClass: "landing-larg-slider-left-btn",
       rightBtnClass: "landing-larg-slider-right-btn",
       viewGap: 0,
       moveNumber: 100,
       itemLength: 3,
       posChar: "%"     
    })}

    </div>

    `)


}