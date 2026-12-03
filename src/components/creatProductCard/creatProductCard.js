import { html } from "../../package/events/index.js"




export const creatProductCard=(item)=>{
    return (  
        html`
            
              <div class="product-card">
               <img class="product-card-img" src="${item.pic}">       
         
              <div class="product-info">
               <h3 class="product-info-h3">${item.name}</h3>
               <p class="product-info-p">${item.price}</p>

              </div> 
             </div> 
             
            
    `
    )
   
}


