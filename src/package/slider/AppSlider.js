import { customBtn } from "../../components/index.js"
import { html } from "../events/index.js"
import { injectStyle } from "../inject-style/injectStyle.js"
import { useState } from "../state/index.js"

injectStyle("./src/package/slider/appSlider.css")

export const AppSliderItem = ({children, cardWidth}) => {
    return (`
        <div class="app-slider-item" style="width: ${cardWidth};">${children}</div>
    `)
}

export const AppSlider = ({
    leftBtnClass,
    rightBtnClass,
    children,
    moveNumber,
    viewGap,
    sliderName,
    posChar,
    itemLength,
    DotsClass,
    activeDots=false,
}) => {
    const [position, setPosition] = useState(0)

    setTimeout(() => {
        const leftBtnElem = document.querySelector(`.${leftBtnClass}`)
        const rightBtnElem = document.querySelector(`.${rightBtnClass}`)
    
        
       if (activeDots) {
    const DotsElem = document.querySelectorAll(`.${DotsClass} li`)
           console.log("dots");
        DotsElem.forEach((dots, number) => {
        dots.addEventListener("click", () => { setPosition(number * (moveNumber + viewGap)) })
    })
}
// console.log("leftBtnElem==>",leftBtnElem)
// console.log("rightBtnElem==>",rightBtnElem)
        rightBtnElem.addEventListener("click", () => {
            if (position < (100 * (itemLength - 1)) || position == 0) {
                setPosition(position + (moveNumber + viewGap))
            }
        })
    
        leftBtnElem.addEventListener("click", () => {
            if (position > 0) {
                setPosition(position - (moveNumber + viewGap))
            }
        })


    }, 100)

    return (html`
        <div class="app-slider-container">
            <div
                class="app-slider-gallery"
                data-transition="${sliderName}"
                style="transform: translateX(${position}${posChar}); gap: ${viewGap}px;"
            >
                ${children}
            </div>
             
              <div class="app-slider-btn" >
                            
                    ${customBtn({type:"submit",classname:leftBtnClass,text:"<", onclick:()=>{}})}      
                    ${customBtn({type:"submit",classname:rightBtnClass,text:">", onclick:()=>{}})}
                    
             </div>


              ${activeDots ? ` <ul class="${DotsClass}">
               ${Array.from({ length: itemLength }, (_, number) => `
            <li data-index="${number}"></li>   
        `).join("")}
        
      
        
    </ul>
` : ""}
        </div>
    `)
} 
                // <button class="${leftBtnClass}"><</button>
                // <button class="${rightBtnClass}">></button>