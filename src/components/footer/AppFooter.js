import { html } from "../../package/events/index.js"
import { useTranslations } from "../../package/i18n/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"

injectStyle("./src/components/footer/appFooter.css")

export const AppFooter=()=>{


 const translateFooter=useTranslations("footer") 

return(html`
    <div class="appFooter"> 
      <div class="appFooter-top"> 
       <div class="appFooter-top-logo">
       
        <h3>🛍 ${translateFooter("h3")}</h3>
            <p>
               
               ${translateFooter("p")}
            </p>


      </div>
        <div class="footer-top-about">
            <h4> ${translateFooter("h4")}</h4>
            <a href="#"> ${translateFooter("aOne")}</a>
            <a href="#"> ${translateFooter("atwo")}</a>
            <a href="#"> ${translateFooter("athree")}</a>
            <a href="#"> ${translateFooter("afour")}</a>
        </div>
        <div class="footer-top-about">
            <h4> ${translateFooter("h4")}</h4>
            <a href="#"> ${translateFooter("aOne")}</a>
            <a href="#">${translateFooter("atwo")} </a>
            <a href="#">${translateFooter("athree")}</a>
            <a href="#">${translateFooter("afour")}</a>
        </div>
           

        <div class="footer-top-about">
             <h4> ${translateFooter("h4")}</h4>
            <a href="#"> ${translateFooter("aOne")}</a>
              <a href="#"> ${translateFooter("atwo")}</a>
             <a href="#"> ${translateFooter("athree")}</a>
             <a href="#"> ${translateFooter("afour")}</a>
        </div>

          <div class="footer-top-icons">
            <div class="icon-squer"></div>
            <div class="icon-squer"></div>
            <div class="icon-squer"></div>
            <div class="icon-squer"></div>
        </div>

    </div>

      <div class="appFooter-bottom"> 

        <div class="appFooter-bottom-icons">
            <a href="#">◎</a>
            <a href="#">➤</a>
            <a href="#">◉</a>
            <a href="#">ⓟ</a>
        </div>

        <p>   ${translateFooter("pBrand")}</p>

    </div>

      </div>
      

    </div>
    
    `)


}




