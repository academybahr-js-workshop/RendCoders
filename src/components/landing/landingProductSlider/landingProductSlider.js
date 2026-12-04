import { html } from "../../../package/events/index.js"
import { AppSlider, AppSliderItem } from "../../../package/slider/AppSlider.js"
import { creatProductCard } from "../../creatProductCard/creatProductCard.js"

import { customBtn } from "../../customBtn/customBtn.js"
import { landingTitle } from "../landingTitle/landingTitle.js"

export const landingProductSlider=({dataBase})=>{
   
return(html`
    
     <div class="landing-page-product-slider">
                     <div class="landing-page-product-slider-btn">
                    <button class="landing-product-slider-right-btn"><</button>
                    <button class="landing-product-slider-left-btn">></button>
                    </div>
                    ${AppSlider({
                       sliderName:"landing-product-slider",
                       children:dataBase.map((item)=>{
                           return AppSliderItem({
                                children:creatProductCard(item), 
                                cardWidth:"320px", 
                                cardHeight:"360px",
                             
                               
                    
                            })
                       }).join(""),
                       leftBtnClass: "landing-product-slider-left-btn",
                       rightBtnClass: "landing-product-slider-right-btn",
                       viewGap: 25,
                       moveNumber: 30,
                       itemLength: 8,
                       posChar: "%"     
                    })
                    }
                   
               
                </div>
              
             
    
    
    `)


}
// ${landingTitle({ rightTitle:rightText , leftTitle:leftText  })}

//${customBtn({type:"submit",classname:"btn-slider-right", onclick:()=>{}})}
//${customBtn({type:"submit",classname:"btn-slider-left", onclick:()=>{}})}