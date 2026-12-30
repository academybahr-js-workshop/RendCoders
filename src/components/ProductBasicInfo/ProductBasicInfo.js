import { html } from "../../package/events/index.js";
import { useTranslations } from "../../package/i18n/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { useNavigation } from "../../package/router/router.js";
import { shoppingBagCard } from "../basket/shoppingBagCard/shoppingBagCard.js";

injectStyle("./src/components/ProductBasicInfo/ProductBasicInfo.css");

export function ProductBasicInfo(props = {}) {
  const navigation = useNavigation();
// translate
  const translateDetail=useTranslations("detailPage") 
 const translateDetailColors=useTranslations("detailPage.color") 
// 


  let selectedSize = null;
  let selectedColor = null;

  const clickHandler = () => {
    if (!selectedSize || !selectedColor) {
      alert("لطفاً سایز و رنگ محصول را انتخاب کنید");
      return;
    }
    let card = JSON.parse(localStorage.getItem("shoppingCard")) || [];

    const existingProduct = card.find(
      (item) =>
        item.id === props.id &&
        item.size === selectedSize &&
        item.color === selectedColor,
    );

    if (existingProduct) {
      existingProduct.count += 1;
    } else {
      card.push({
        id: props.id,
        size: selectedSize,
        color: selectedColor,
        count: 1,
      });
    }

    localStorage.setItem("shoppingCard", JSON.stringify(card));

    navigation("/basket");
  };

  const sizes = ["S", "M", "L", "XL"];
 const colors = [
    { key: "blue", title: translateDetailColors("blue") },
    { key: "black", title: translateDetailColors("black") },
    { key: "darkBlue", title: translateDetailColors("darkBlue") },
    { key: "green", title: translateDetailColors("green") }
];
  const sizeClickHandler = (event, element) => {
    if (element.classList.contains("unavailable")) return;

    document.querySelectorAll(".product-size li").forEach((item) => {
      item.classList.remove("selected");
    });

    element.classList.add("selected");

    selectedSize = element.dataset.size;
  };

  const colorClickHandler = (event, element) => {
    if (element.classList.contains("unavailable")) return;

    document.querySelectorAll(".product-color li").forEach((item) => {
      item.classList.remove("selected");
    });

    element.classList.add("selected");

    selectedColor = element.dataset.color;
  };

  return html`
        <div class="product-info-panel">
            <h1 class="product-title-text">${props.title}</h1>
            <p class="product-description">${props.description}</p>

                <label>${translateDetail("sizeCart")}</label>
      <ul class="product-size">
        ${sizes
          .map((element) => {
            const isAvailable = props.size.includes(element);
            const className = isAvailable ? "available" : "unavailable";

            return html`
              <li
                class="${className}"
                data-size="${element}"
                onclick=${sizeClickHandler}
              >
                ${element}
              </li>
            `;
          })
          .join("")}
      </ul>

            <label>${translateDetailColors("lablecolors")}</label>
            <ul class="product-color">
               ${colors.map((element) => {
                   const isAvailable = props.color.includes(element.key);
                   const className = isAvailable ? "available" : "unavailable";

                   return html`
                     <li
                       class="${className}"
                       data-color="${element.key}"
                       onclick=${colorClickHandler}
                     >
                       ${element.title}
                     </li>
                   `;
                 })
                 .join("")}
            </ul>
            <h2 class="product-price">  ${props.price.toLocaleString("fa-ir")} <span>تومان</span><h2/>
            <button  type="submit" class="add-to-basket-btn" id="add-to-cart-btn"   onclick=${() => clickHandler()}>${translateDetail("basketBtn")}</button>
            <button  type="submit" class="add-to-basket-btn" id="add-to-cart-btn"   onclick=${() => clickHandler()}>${translateDetail("orderBtn")}</button>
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
