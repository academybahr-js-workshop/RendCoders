import { landingProductSlider } from "../landingProductSlider/landingProductSlider.js"
import { landingTitle } from "../landingTitle/landingTitle.js"

export const categoriesGrid=({righttitle,lefttitle})=>{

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
    return(`
        <div class="categoriesGrid-landing">
        ${landingTitle({rightTitle:righttitle,leftTitle:lefttitle})}
        ${landingProductSlider({dataclothes:productjson})}
        </div>

        
        
        `)
}