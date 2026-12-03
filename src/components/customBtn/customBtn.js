import { html } from "../../package/events/index.js"

export const customBtn=({type="button",text,classname,onclick})=>{

     return(html`
    <button
     type="${type}" 
     onclick=${()=>{onclick()}} 
     class="${classname}"
     >${text}
   
     
   </button>
 `)

   
    



}


