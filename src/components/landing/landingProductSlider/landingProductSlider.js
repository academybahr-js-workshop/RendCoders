import { html } from "../../../package/events/index.js"
import { injectStyle } from "../../../package/inject-style/injectStyle.js"
import { AppSlider, AppSliderItem } from "../../../package/slider/AppSlider.js"
import { creatProductCard } from "../../creatProductCard/creatProductCard.js"
import { ProductCardjson } from "../../Database/ProductCardjson.js"
import { productjsonAll } from "../../Database/productjson.js"

injectStyle("./src/components/landing/landingProductSlider/landingProductSlider.css")

const filterItems=(jsonList,filtercallback)=>{
    const results=[];
    for (let el of jsonList){
        if(filtercallback(el)){
            results.push(el);
        }
    }
    return results;
   }
   const filterProductList=(filterName)=>{
    const filtercloth=filterItems(ProductCardjson,el => el.name === filterName)
    return filtercloth

   }

export const landingProductSlider=(slider)=>{
   
  
  return(html`
    
                   <div class="landing-page-product-slider">
                          ${AppSlider({
                       sliderName:`landing-product-slider-${slider}`,

                       children:filterProductList(slider).map((item)=>{
                           return AppSliderItem({
                                children:creatProductCard(item), 
                                cardWidth:"320px", 
                                cardHeight:"380px",
                            })     
                       }).join(""),
                       leftBtnClass: `landing-product-slider-left-btn-${slider}`,
                       rightBtnClass:`landing-product-slider-right-btn-${slider}`,
                       viewGap: 25,
                       moveNumber: 10,
                       itemLength:filterProductList(slider).length,
                       posChar: "%"     
                    })
                    }
                   
               
                </div>
              
             
    
    
    `)

}
// ${landingTitle({ rightTitle:rightText , leftTitle:leftText  })}

//${customBtn({type:"submit",classname:"btn-slider-right", onclick:()=>{}})}
//${customBtn({type:"submit",classname:"btn-slider-left", onclick:()=>{}})}