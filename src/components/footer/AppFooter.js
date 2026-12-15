import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"

injectStyle("./src/components/footer/appFooter.css")

export const AppFooter=()=>{


return(html`
    <div class="appFooter"> 
      <div class="appFooter-top"> 
       <div class="appFooter-top-logo">
       
        <h3>🛍 لوگو</h3>
            <p>
                لورم ایپسوم متن ساختگی با تولید
                سادگی نامفهوم از صنعت چاپ، و با
                استفاده از طراحان گرافیک است.
                چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطر آنچنان که لازم است.
            </p>


      </div>
        <div class="footer-top-about">
            <h4>درباره ما و محصولات</h4>
            <a href="#">تنوع محصولات</a>
            <a href="#">درباره ما</a>
            <a href="#">مقالات</a>
            <a href="#">مقالات</a>
        </div>
        <div class="footer-top-about">
            <h4>درباره ما و محصولات</h4>
            <a href="#">تنوع محصولات</a>
            <a href="#">درباره ما</a>
            <a href="#">مقالات</a>
            <a href="#">مقالات</a>
        </div>
           

        <div class="footer-top-about">
            <h4>درباره ما و محصولات</h4>
            <a href="#">تنوع محصولات</a>
            <a href="#">درباره ما</a>
            <a href="#">مقالات</a>
            <a href="#">مقالات</a>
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

        <p>تمامی حقوق متعلق به برند شما می‌باشد</p>

    </div>

      </div>
      

    </div>
    
    `)


}




