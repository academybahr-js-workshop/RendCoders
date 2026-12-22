import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { CustomInput } from "../index.js";

injectStyle("./src/components/SortHeader/SortHeader.css");

export function SortHeader({ onSearch, searchValue, onSort }) {
  return html`
    <div class="sort-header-container">
      <div id="sort-header-search">
        ${CustomInput({
          containerWidth: "250px",
          type: "search",
          placeholder: "جستجو کنید",
          name: "product-search",
          value: searchValue,
          onInput: onSearch,
        })}
      </div>
      <span>مرتب سازی بر اساس:</span>
      <select
        class="sort-header-select"
        onchange=${(event) => {
          onSort(event.target.value);
        }}
      >
        <option value="newest">جدیدترین</option>
        <option value="cheapest">ارزان‌ترین</option>
        <option value="expensive">گران‌ترین</option>
      </select>
    </div>
  `;
}
