import { html } from "../../../package/events/index.js";
import { injectStyle } from "../../../package/inject-style/injectStyle.js";
import { creatProductCard } from "../../creatProductCard/creatProductCard.js";
import { productjsonAll } from "../../Database/productjson.js";

injectStyle("./src/components/productpage/productpagecards/productPageCards.css")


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

   export const productPageCards=(filter)=>{
      
     
     return(html`
       
                      ${filterProductList(filter).map((item)=>{
                        return(`
                            
                             <div class="product-page-card"> 
                              
            
                                ${ creatProductCard(item)}

                             </div>
                            
                            
                            `)
                            
                                   
                
                            
                                   
                           }).join("")}
                              
                
`)}