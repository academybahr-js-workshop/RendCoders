import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"

injectStyle("./src/components/customBtn/customBtn.css")

export const customBtn=({type="button",text,classname,onclick})=>{

     return(html`
    <button  type="${type}"  onclick=${()=>{onclick()}}  class="${classname}">${text} </button>
 `)

}


