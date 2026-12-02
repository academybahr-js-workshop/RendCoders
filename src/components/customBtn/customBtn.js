import { html } from "../../package/events/index.js"

export const customBtn=({type="button",text,styleBtn,onclick})=>{
if (styleBtn){
     return(html`
    <button type="${type}" onclick=${()=>{onclick()}} class="btn-active">${text}</button>
 `)
}else{
     return(html`
    <button type="${type}" onclick=${()=>{onclick()}} class="btn-inactive">${text}</button>
 `)

}

}
