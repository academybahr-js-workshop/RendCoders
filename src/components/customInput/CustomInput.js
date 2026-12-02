import { html } from "../../package/events/index.js"
import { useState } from "../../package/state/index.js"

export const CustomInput = ({containerWidth,type,placeholder,onInput,leftIcon,rightIcon,name,value}) => {

   const[showPasswordFlag,setPasswordFlag]=useState(false)
    return (
       html`
            <div class="custom-input" style="${containerWidth}">
               ${leftIcon && leftIcon !="" ? `<img src="${leftIcon}"/>` : ""}
                <input 
                type=${type} 
                placeholder="${placeholder} "
                
                oninput=${(event)=>{onInput(event.target.value)}} 
                name=${name}
                />
                 ${
                  type=="password" ?
                  showPasswordFlag ? `<img src="./src/assets/icons/eye.svg" />`: `<img src="./src/assets/icons/eye.svg" />`

                  
                  : rightIcon && rightIcon!="" ? `<img src="${rightIcon}" />` : ""}
            </div> 
            `)
}