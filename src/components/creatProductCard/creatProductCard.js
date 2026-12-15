import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";

injectStyle("./src/components/creatProductCard/creatProductCard.css");

export const creatProductCard = (item) => {
  return html`
    <div class="product-card">
      <img class="product-card-img" src="${item.picture}" />

      <h3 class="product-info-h3">${item.title}</h3>
      <p class="product-info-p">${item.price}</p>
    </div>
  `;
};
