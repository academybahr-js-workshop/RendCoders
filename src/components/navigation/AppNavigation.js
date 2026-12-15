import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { useNavigation } from "../../package/router/router.js"

injectStyle("./src/components/navigation/AppNavigation.css")

export const appNavigation=({dataNavigation})=>{

        // console.log("dataNavigation==>",dataNavigation)
        
        const navigation=useNavigation()
        
        const clickHandler=(link)=>{
        navigation(link)
        }
        
        return(
            `
            <div class="app-navigation">${
                
                dataNavigation.map((item)=>{
                    // console.log("item==>",item)
                return(
                html`
                    <span onclick=${()=>{
                    // console.log("item click==>",item)
                    // navigation(item.link)  
                    clickHandler(item.link)
                    }}>${item.text}</span>`
                )      
                }).join("")
            }</div> 
            `)
} 