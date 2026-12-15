import { productPageCards } from "../productpagecards/productPageCards.js"

export const categoryProductPage=({categoryname})=>{

return(`
        <div class="categoriesGrid-product-page">
       
        ${productPageCards(categoryname)}
         
        </div>    
        
        `)



}