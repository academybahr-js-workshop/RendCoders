import { html } from "../../../package/events/index.js"
import { AppSlider, AppSliderItem } from "../../../package/slider/AppSlider.js"

import { customBtn } from "../../customBtn/customBtn.js"
import { landingTitle } from "../landingTitle/landingTitle.js"

export const landingProductSlider=({dataclothes})=>{
    const productjson=[
        {id:1, name:"دورس", pic:"src/assets/images/landingImagesProduct/01.png",price:"3500000تومان"},
        {id:2, name:"شومیز", pic:"src/assets/images/landingImagesProduct/02.png",price:"3500000تومان"},
        {id:3, name:"پیراهن", pic:"src/assets/images/landingImagesProduct/03.png",price:"3500000تومان"},
        {id:4, name:"بلوز", pic:"src/assets/images/landingImagesProduct/04.png",price:"3500000تومان"},
        {id:5, name:"دورس", pic:"src/assets/images/landingImagesProduct/01.png",price:"3500000تومان"},
        {id:6, name:"شومیز", pic:"src/assets/images/landingImagesProduct/02.png",price:"3500000تومان"},
        {id:7, name:"پیراهن", pic:"src/assets/images/landingImagesProduct/03.png",price:"3500000تومان"},
        {id:8, name:"بلوز", pic:"src/assets/images/landingImagesProduct/04.png",price:"3500000تومان"},
          
    ]

return(html`
    
     <div class="landing-page-product-slider">
               
                    <button class="landing-product-slider-right-btn"><</button>
                    <button class="landing-product-slider-left-btn">></button>
                    ${AppSlider({
                       sliderName:"landing-product-slider",
                       children:dataclothes.map((item)=>{
                           return AppSliderItem({
                                children: `<img src="${item.pic}"/>`, 
                                cardWidth:"320px", 
                                cardHeight:"350px"      
                            })
                       }).join(""),
                       leftBtnClass: "landing-product-slider-left-btn",
                       rightBtnClass: "landing-product-slider-right-btn",
                       viewGap: 10,
                       moveNumber: 30,
                       itemLength: 8,
                       posChar: "%"     
                    })}
                
                </div>
              
                </div>
    
    
    `)


}
// ${landingTitle({ rightTitle:rightText , leftTitle:leftText  })}

//${customBtn({type:"submit",classname:"btn-slider-right", onclick:()=>{}})}
//${customBtn({type:"submit",classname:"btn-slider-left", onclick:()=>{}})}