import { html } from "../../../package/events/index.js"
import { useTranslations } from "../../../package/i18n/index.js";
import { injectStyle } from "../../../package/inject-style/injectStyle.js"


injectStyle("./src/components/basket/shoppingBagCard/shoppingBagCard.css")

export const shoppingBagCard=(item,deleteItem)=>{

// translate
const translateDetailColors = useTranslations("detailPage.color");
// 
  const clickHandler=()=>{

   deleteItem?.(item) 

  }

return(html`
    
    <div class="shopping-bag">
    
          <div class="shopping-bag-image"> 
          <img class="shopping-bag-img" src="${item.picture}" />
          </div>


            <div class="shopping-bag-about">

              <div class="shopping-bag-about-title"><span>${item.title}</span>
              <img class="shopping-bag-about-delete-img"  src="./src/assets/icons/delete.png"   onclick=${()=>clickHandler()} />
              </div>


             <div class="shopping-bag-about-product">

                    <div class="shopping-bag-about-product-size">
                    <img class="shopping-bag-about-product-img" src="./src/assets/icons/size.png"/>
                    <span>${item.size}</span>
                    </div>

                    <div class="shopping-bag-about-product-color">
                    <img class="shopping-bag-about-product-img" src="./src/assets/icons/colorpalet.png" />
                    <span>${translateDetailColors(item.color)}</span>
                    </div>

                    <div class="shopping-bag-about-product-send">
                    <img class="shopping-bag-about-product-img" src="./src/assets/icons/car.png" /> 
                    <span>ارسال سه روز کاری</span>
                    </div>
                    
               </div>
               
              <div class="shopping-bag-about-bottom">

                  <div class="shopping-bag-about-buttons">
                  <img class="shopping-bag-about-btn-mines-img" src="./src/assets/icons/mines.png" /> 
                  <span class="shopping-bag-about-count"> ${item.count || 1} </span>
                  <img class="shopping-bag-about-btn-plus-img" src="./src/assets/icons/plus.png" /> 
                  </div>
                  <div class="shopping-bag-about-price">${item.price}</div>
            
               </div>

             
             
     </div>
     
    </div>
      <div class="shopping-bag-border">
             <img class="shopping-bag-border-img" src="./src/assets/icons/Line.png" /> 
             </div>
    
    `)

}