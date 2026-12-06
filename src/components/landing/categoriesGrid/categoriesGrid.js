import { productjsonAll } from "../../Database/productjson.js"
import { landingProductSlider } from "../landingProductSlider/landingProductSlider.js"
import { landingTitle } from "../landingTitle/landingTitle.js"

export const categoriesGrid=({righttitle,lefttitle,sliderTitle})=>{

    
    return(`
        <div class="categoriesGrid-landing">
        ${landingTitle({rightTitle:righttitle,leftTitle:lefttitle})}
        ${landingProductSlider(sliderTitle)}

        </div>    
        
        `)
}

// const filterResult=productjsonAll.filter(item => item.id == category.id )