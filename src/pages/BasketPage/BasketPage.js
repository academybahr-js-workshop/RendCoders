import { categoriesGrid, customBtn, CustomInput, MainPagesLayout, ProductCardjson, shoppingBagCard, shoppingBagDetail } from "../../components/index.js"
import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { useSearchParams } from "../../package/router/router.js"

injectStyle("./src/pages/BasketPage/BasketPage.css")
 
let currentProduct = null;

const BasketPage = (productId) => {  
    // const [state, setState] = useState()
 



  const searchParams = useSearchParams();
  productId = searchParams.get("productId");

  currentProduct = ProductCardjson.find((x) => x.id === parseInt(productId));

    return (MainPagesLayout({
        
        children:
            (html`
            <div class="basket-page">
                <div class="main-basket">
                    <div class="right-basket"> <span class="right-basket-lable">سبد خرید شما</span>
                       <div class="right-basket-products"> 
                       
                                  ${shoppingBagCard(currentProduct)}
                       </div>
                    </div>

                    <div class="left-basket"> <span class="left-basket-lable">جزییات خرید </span>
                         <div class="left-basket-details">
                        
                          ${shoppingBagDetail(currentProduct)}
                          <div class="left-basket-details-input"> ${CustomInput({containerWidth:"100%",placeholder:"کد تخفیف را وارد کنید",type:"text"})}</div>
                         </div>
                         
                       ${customBtn({type:"submit",classname:"left-basket-details-btn",text:"ثبت سفارش", onclick:()=>{}})}
                    
                    </div>
                  
                </div>
                <div class="basket-page-slider">
                ${categoriesGrid({righttitle:"پرفروش ترین ها",lefttitle:"مشاهده بیشتر",sliderTitle:"شومیز"})}
                </div>
            </div>
       `)
    }))
}
export default BasketPage

