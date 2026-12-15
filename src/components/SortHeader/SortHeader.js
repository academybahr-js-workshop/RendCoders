import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { CustomInput } from "../index.js";

injectStyle("/src/components/SortHeader/SortHeader.css");

export function SortHeader({ onSearch, searchValue }) {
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
      <input type="search" placeholder="جدیدترین" />
    </div>
  `;
}
