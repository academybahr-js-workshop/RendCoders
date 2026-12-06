import { html } from "../../../package/events/index.js"
import { AppSlider, AppSliderItem } from "../../../package/slider/AppSlider.js"
import { creatProductCard } from "../../creatProductCard/creatProductCard.js"
import { productjsonAll } from "../../Database/productjson.js"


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
    const filtercloth=filterItems(productjsonAll,el => el.category === filterName)
    return filtercloth

   }

export const landingProductSlider=(slider)=>{
   
  
  return(html`
    
     <div class="landing-page-product-slider">
                     <div class="landing-page-product-slider-btn">
                    <button class="landing-product-slider-right-btn-${slider}"><</button>
                    <button class="landing-product-slider-left-btn-${slider}">></button>
                    </div>
                    ${AppSlider({
                       sliderName:`landing-product-slider-${slider}`,
                       children:filterProductList(slider).map((item)=>{
                           return AppSliderItem({
                                children:creatProductCard(item), 
                                cardWidth:"320px", 
                                cardHeight:"380px",
                          
                            })
                       }).join(""),
                       leftBtnClass: "landing-product-slider-left-btn",
                       rightBtnClass:"landing-product-slider-right-btn",
                       viewGap: 25,
                       moveNumber: 300,
                       itemLength:filterProductList.length,
                       posChar: "%"     
                    })
                    }
                   
               
                </div>
              
             
    
    
    `)


}
// ${landingTitle({ rightTitle:rightText , leftTitle:leftText  })}

//${customBtn({type:"submit",classname:"btn-slider-right", onclick:()=>{}})}
//${customBtn({type:"submit",classname:"btn-slider-left", onclick:()=>{}})}