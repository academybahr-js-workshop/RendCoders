import { landingProductSlider } from "../landingProductSlider/landingProductSlider.js"
import { landingTitle } from "../landingTitle/landingTitle.js"

export const categoriesGrid=({righttitle,lefttitle,jsonData})=>{

    
    return(`
        <div class="categoriesGrid-landing">
        ${landingTitle({rightTitle:righttitle,leftTitle:lefttitle})}
        ${landingProductSlider({dataclothes:jsonData})}

        </div>

        
        
        `)
}