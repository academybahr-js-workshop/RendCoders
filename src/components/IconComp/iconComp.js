import { html } from "../../package/events/index.js"

export const iconComp=({src , onClick ,size})=>{

return(html`
    
    <img src="${src}" onclick=${()=>{onClick()}} style="width:${size}px ; height:${size}px"/>
    
    `)

}