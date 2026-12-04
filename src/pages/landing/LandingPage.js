import { categoriesGrid,landingBanerSlider, MainPagesLayout } from "../../components/index.js"
import { html } from "../../package/events/index.js"


const LandingPage = () => {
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
            const newproductjson=[
                {id:1, name:"دورس", pic:"src/assets/images/landingImagesProduct/01.png",price:"3500000تومان"},
                {id:2, name:"شومیز", pic:"src/assets/images/landingImagesProduct/02.png",price:"3500000تومان"},
                {id:3, name:"پیراهن", pic:"src/assets/images/landingImagesProduct/03.png",price:"3500000تومان"},
                {id:4, name:"بلوز", pic:"src/assets/images/landingImagesProduct/04.png",price:"3500000تومان"},
                {id:5, name:"دورس", pic:"src/assets/images/landingImagesProduct/01.png",price:"3500000تومان"},
                {id:6, name:"شومیز", pic:"src/assets/images/landingImagesProduct/02.png",price:"3500000تومان"},
                {id:7, name:"پیراهن", pic:"src/assets/images/landingImagesProduct/03.png",price:"3500000تومان"},
                {id:8, name:"بلوز", pic:"src/assets/images/landingImagesProduct/04.png",price:"3500000تومان"},
                  
            ]
 
    return (MainPagesLayout({
        children:
            (html`
            <div class="landing-page">
                ${landingBanerSlider()}
                ${categoriesGrid({righttitle:"پرفروش ترینها",lefttitle:"بیشتر",jsonData:productjson})}
                ${categoriesGrid({righttitle:"جدیدترین ها",lefttitle:"بیشتر",jsonData:newproductjson})}
            </div>
       `)
    }))
}
export default LandingPage