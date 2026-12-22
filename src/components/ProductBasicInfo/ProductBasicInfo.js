import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { useNavigation } from "../../package/router/router.js";
import { shoppingBagCard } from "../basket/shoppingBagCard/shoppingBagCard.js";

injectStyle("./src/components/ProductBasicInfo/ProductBasicInfo.css");

export function ProductBasicInfo(props = {}) {


  const navigation = useNavigation();
  
    const clickHandler = (productId) => {
      navigation("/basket?productId=" + productId);
     

    };
  
  const sizes = ["S", "M", "L", "XL"];
  const colors = ["آبی آسمانی", "مشکی", "سورمه ای", "سبز"];
  return html`
        <div class="product-info-panel">
            <h1 class="product-title-text">${props.title}</h1>
            <p class="product-description">${props.description}</p>
            <h2 class="product-price">  ${props.price.toLocaleString("fa-ir")} <span>تومان</span><h2/>
                <label>سایزبندی</label>
      <ul class="product-size">
        ${sizes.map((element) => {
            const isAvailable = props.size.includes(element);
            const className = isAvailable ? "available" : "unavailable";

            return `
              <li class="${className}" data-size="${element}">
                ${element}
              </li>
            `;
          })
          .join("")}
      </ul>

            <label>رنگ ها</label>
            <ul class="product-color">
               ${colors.map((element) => {
                   const isAvailable = props.color.includes(element);
                   const className = isAvailable ? "available" : "unavailable";

                   return `
              <li class="${className}" data-color="${element}">
                ${element}
              </li>
            `;
                 })
                 .join("")}
            </ul>
            <button  type="submit" class="add-to-basket-btn" id="add-to-cart-btn"   onclick=${() => {
        clickHandler(props.id);
      }}>افزودن به سبد خرید</button>
        </div>
    `;
}





//   const searchParams = useSearchParams();
  //   const productId = searchParams.get("productId");
  //   const currentProduct = ProductCardjson.find(
  //     (x) => x.id === parseInt(productId),
  //   );
  // const ProductSize= ProductCardjson.find((x) => x.size === parseInt(productId));

  //   const SizeClickHandler = (productId, event) => {
  //     if (event.target.closest("li").dataset.size === currentProduct.size) {
  //     }
  //   };

  //   const SizeClickHandler = () => {
  //     document.querySelectorAll("ul.product-size li").forEach((element) => {
  //       if (props.size.includes(element.dataset.size)) {
  //         element.classList.add("show");
  //         element.classList.remove("hide");
  //       } else {
  //         element.classList.remove("show");
  //         element.classList.add("hide");
  //       }
  //     });
  //   };
  //   SizeClickHandler();