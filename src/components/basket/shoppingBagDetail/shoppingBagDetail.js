import { html } from "../../../package/events/index.js"
import { injectStyle } from "../../../package/inject-style/injectStyle.js"


injectStyle("./src/components/basket/shoppingBagDetail/shoppingBagDetail.css")

export const shoppingBagDetail=(item)=>{

    return(html`
    
        <div class="shopping-bag-detail">

        <div class="shopping-bag-count">تعداد محصول</div>
      
         <div class="shopping-bag-name">
         <div class="shopping-bag-detail-title"><span>${item.title}</span></div>
         <div class="shopping-bag-detail-price">${item.price}</div>
        
        </div>

        </div>
        
        
        
        `)
}