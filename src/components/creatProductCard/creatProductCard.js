import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { useNavigation } from "../../package/router/router.js";

injectStyle("./src/components/creatProductCard/creatProductCard.css");

export const creatProductCard = (item) => {
  const navigation = useNavigation();

  const clickHandler = (productId) => {
    navigation("/ProductDetail?productId=" + productId);
  };
  return html`
    <div
      class="product-card"
      onclick=${() => {
        clickHandler(item.id);
      }}
    >
      <div class="product-card-image">
        <img class="product-card-img" src="${item.picture}" />
      </div>
      <h3 class="product-info-h3">${item.title}</h3>
      <p class="product-info-p">
        ${Number(item.price).toLocaleString("fa-IR")} تومان
      </p>
    </div>
  `;
};
