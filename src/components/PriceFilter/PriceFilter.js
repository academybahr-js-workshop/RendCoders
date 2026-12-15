import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";

injectStyle("./src/components/PriceFilter/PriceFilter.css");

export const PriceFilter = (props, updateState) => {
  return html`
    <div class="filter-block">
      <h3>قیمت</h3>

      <label class="price-holder">
        <input
          type="range"
          id="filter-price"
          min="0"
          step="100000"
          max="80000000"
          value="${props.price}"
          oninput=${(e) => {
            console.log("قیمت انتخاب‌شده:", e.target.value);
            updateState({
              price: Number(e.target.value),
              currentPage: 1,
            });
          }}
        />

        <output id="price-out">
          ${props.price.toLocaleString("fa-IR")} تومان
        </output>
      </label>
    </div>
  `;
};
