import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { useState } from "../../package/state/index.js"
import { iconComp } from "../index.js"


injectStyle("./src/components/customInput/customInput.css")

export const CustomInput = ({containerWidth,type,placeholder,onInput,name,value,leftIcon,rightIcon,onRightIconClick}) =>{
   const [inputPasswordType,setInputPasswordType]=useState("password")
   const[showPasswordFlag,setShowPasswordFlag]=useState(false)
   const[inputValue,setInputValue]=useState(value)

// console.log("showPasswordFlag==>",showPasswordFlag)

   const showPasswordInputData=()=>{
     setShowPasswordFlag(true)
     setInputPasswordType("text")
   }
   const hidePasswordInputData=()=>{
     setShowPasswordFlag(false)
     setInputPasswordType("password")  
   }
    return (html`
            <div class="custom-input" style="width: ${containerWidth};">
               ${leftIcon && leftIcon !="" ? iconComp({src:leftIcon,size:20,onClick:()=>{}}) : ""}
                <input 
                type="${type == "password" ? inputPasswordType : type}"
                placeholder="${placeholder}"
               
                oninput=${(event)=>{
                setInputValue(event.target.value)  
                onInput?.(event.target.value)
                }} 
                  name="${name}"
                 value="${inputValue}"
                />

                 ${
                  type == "password" ?
                  showPasswordFlag ? iconComp({
                     src:"./src/assets/icons/eye-off-line.svg", 
                     size:20,
                     onClick:()=>{hidePasswordInputData()} 
                     }): iconComp({
                        src:"./src/assets/icons/eye.svg",
                        size:20,
                        onClick:()=>{showPasswordInputData()}
                     })

                  
                  : rightIcon && rightIcon!="" ? 
                  iconComp({
                     src:rightIcon, 
                     size:20,
                     onClick:()=>{
                         console.log("آیکون کلیک شد");
                        onRightIconClick?.()},
                     }) : ""}
            </div> 
            `)
}