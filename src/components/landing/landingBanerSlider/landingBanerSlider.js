
import { html } from "../../../package/events/index.js"
import { injectStyle } from "../../../package/inject-style/injectStyle.js"
import { AppSlider, AppSliderItem } from "../../../package/slider/AppSlider.js"

injectStyle("./src/components/landing/landingBanerSlider/landingBanerSlider.css")

export const landingBanerSlider= ()=>{
   
// var position=0

// const clickMoveHandler=(sliderNumber)=>{

// const slider=document.querySelector(".landing-larg-slider");
// if (!slider) return
// const position= -100 * sliderNumber
// slider.style.transform = "translateX(${position}%)"
// }
   

    const largSliderData=[

        {id:1, image:"./src/assets/photos/landing/image-slider/04.jpg"},
        {id:2, image:"./src/assets/photos/landing/image-slider/02.png"},
        {id:3, image:"./src/assets/photos/landing/image-slider/01.png"},
        {id:4, image:"./src/assets/photos/landing/image-slider/03.png"},
    
    ]
return(`
    
    <div class="landing-larg-slider">
    <div class="landing-larg-slider-btn">
    <div class="landing-larg-slider-btn-left"></div>
    
    
    </div>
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
       itemLength: 4,
       posChar: "%" ,
       DotsClass: "landing-larg-slider-dots", 
       activeDots:true 
    })}

    
    </div>

    `)


}
