import { html } from "../../package/events/index.js"
import { useState } from "../../package/state/index.js"
import { customBtn } from "../customBtn/customBtn.js"
import { CustomInput } from "../customInput/CustomInput.js"
import { extractFormData } from "./extractFormData.js"

export const formik=({inputData,className,onsubmit,buttonText})=>{

const[showErrorMessageFlag,setShowErrorMessageFlag]=useState(false)
const[allError,setAllError]=useState([]) 

const [errorList,setErrorList]=useState([])

 const submitHandler=(event)=>{
    const formData=extractFormData(event.target)
    
    let errorkey=[]
     for( let key in formData){
       if (formData[key]==""){
        errorkey=[...errorkey,key]
        setErrorList(errorkey) 
        setAllError(errorkey)
        setShowErrorMessageFlag(true)
      }
    }
    if(errorList.length==0){
       onsubmit?.(formData)
    }
        
    
 }   
console.log("errorList==>",errorList)

const changeInputHandler=(inputItem,inputValue)=>{

  // console.log("inputValue==>",inputValue)
  // console.log("inputItem==>",inputItem)

  const isValid=inputItem.errorData.regex.test(inputValue)

  //  console.log("isValid==>",isValid)

   if (isValid){
    const filterError=errorList.filter((error)=>error !=inputItem.name)
    setErrorList(filterError)
    // console.log("filterError==>",filterError)
   }else{
     
    setErrorList(allError)
   }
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
                        onInput:(value)=>{changeInputHandler(item, value)}
                      })}
                   ${errorList.includes(item.name)? `<span class="formik-error-message">${item.errorData.message}</span>` : ""}
                    </div>
                   


                 `) 
                 }).join("")
                  }
                  ${customBtn({type:"submit",classname:"btn-active",text:buttonText, onclick:()=>{}})}
     
      </form>
    `)


}
// ${showErrorMessageFlag ? `<span class="formik-error-message">${item.errorData.message}</span>` : ""}