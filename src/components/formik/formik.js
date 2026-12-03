import { html } from "../../package/events/index.js"
import { customBtn } from "../customBtn/customBtn.js"
import { CustomInput } from "../customInput/CustomInput.js"

export const formik=({inputData,className,onsubmit,buttonText})=>{

 const submitHandler=()=>{
    onsubmit?.()
 }   

return(html`
     <form onsubmit=${(event)=> submitHandler(event)} class="${className} formik">
         ${
                inputData.map((item)=>{
                return(html`
                    <div class="formik-input-controller">
                     ${item.label && item.label !="" ? `<span>${item.label}</span>` : ""}
                      ${CustomInput({
                        containerWidth:item.containerWidth,
                        type:item.type,
                        placeholder:item.placeholder,
                        name:item.name, 
                        leftIcon:item.leftIcon,
                        rightIcon:item.rightIcon,
                      })}
                    </div>
                   
                 `) 
    
                 }).join("")
                  }
                  ${customBtn({type:"submit",classname:"btn-active",text:buttonText, onclick:()=>{}})}
     
      </form>
    `)


}