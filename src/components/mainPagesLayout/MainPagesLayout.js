import {AppHeader} from "../app-header/AppHeader.js"


 export const MainPagesLayout=({children})=>{

return(`
    
    <div class="app-header-pages">
       ${AppHeader()}
    </div>
    <div class="main-pages-container">
       <div class="main-pages-holder">
          ${children}
       </div>
    </div>
    
    `)

}