import { MainPagesLayout } from "../../components/index.js"
import { html } from "../../package/events/index.js"

const BasketPage = () => {  
    // const [state, setState] = useState()
 
    return (MainPagesLayout({
        
        children:
            (html`
            <div class="basket-page">
                <div class="main-basket">
                <div class="right-basket"> <span>سبد خرید شما</span>
                
                <div class="right-basket-products"> </div>
                
                </div>
                <div class="left-basket"> <span>جزییات خرید </span>
                <div class="left-basket-details"></div>
                
                
                </div>
                
                </div>
               
            </div>
       `)
    }))
}
export default BasketPage