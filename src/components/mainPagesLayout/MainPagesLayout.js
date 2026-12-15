import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import {AppHeader} from "../app-header/AppHeader.js"
import { AppFooter } from "../footer/appFooter.js"

injectStyle("./src/components/mainPagesLayout/MainPagesLayout.css")

 export const MainPagesLayout=({children})=>{

return(html`
    
    <div class="app-header-pages">
       ${AppHeader()}
    </div>
    <div class="main-pages-container">
       <div class="main-pages-holder">
          ${children}
       </div>
      
    </div>
     <div class="app-footer-pages">
       ${AppFooter()}
    </div>
    `)

}