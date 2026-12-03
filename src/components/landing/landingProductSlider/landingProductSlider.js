import { html } from "../../../package/events/index.js"
import { creatProductCard } from "../../creatProductCard/creatProductCard.js"
import { customBtn } from "../../customBtn/customBtn.js"
import { landingTitle } from "../landingTitle/landingTitle.js"

export const landingProductSlider=()=>{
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
    
     <div class="landing-page-mini-slider">
                ${landingTitle({ rightTitle: "پرفروش ترین ها", leftTitle: "مشاهده بیشتر" })}
                <div class="products">
                ${productjson.map(item=>creatProductCard(item)).join("")}
                </div>
                ${customBtn({type:"submit",classname:"btn-slider-right", onclick:()=>{}})}
                ${customBtn({type:"submit",classname:"btn-slider-left", onclick:()=>{}})}
                </div>
    
    
    `)


}