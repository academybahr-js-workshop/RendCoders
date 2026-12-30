import { html } from "../../package/events/index.js";
import { useTranslations } from "../../package/i18n/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { CustomInput } from "../index.js";

injectStyle("./src/components/SortHeader/SortHeader.css");



export function SortHeader({ onSearch, searchValue, onSort }) {

   const translateSort=useTranslations("productPage.sortHeader")  

  return html`
    <div class="sort-header-container">
      <div id="sort-header-search">
        ${CustomInput({
          containerWidth: "302px",
          type: "search",
          placeholder: translateSort("search"),
          name: "product-search",
          value: searchValue,
          onInput: onSearch,
        })}
      </div>
      <span>${translateSort("span")}</span>
      <select
        class="sort-header-select"
        onchange=${(event) => {
          onSort(event.target.value);
        }}
      >
        <option value="newest">${translateSort("selectNewest")}</option>
        <option value="cheapest">${translateSort("selectCheapest")}</option>
        <option value="expensive">${translateSort("selectExpensive")}</option>
      </select>
    </div>
  `;
}
