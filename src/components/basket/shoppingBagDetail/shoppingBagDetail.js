import { html } from "../../../package/events/index.js"
import { injectStyle } from "../../../package/inject-style/injectStyle.js"


injectStyle("./src/components/basket/shoppingBagDetail/shoppingBagDetail.css")



export const shoppingBagDetail=(item)=>{

    return(html`
    
        <div class="shopping-bag-detail">
      
         <div class="shopping-bag-name">
         <div class="shopping-bag-detail-title"><span>${item.title}</span></div>
        <div class="shopping-bag-detail-price">
                           ${(Number(item.price) * Number(item.count || 1)).toLocaleString("fa-IR")}
                    </div>
        
        </div>

        </div>
        
        
        
        `)
}