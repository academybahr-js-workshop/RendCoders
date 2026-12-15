import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";

injectStyle("./src/components/checkBox/checkBox.css");

export const checkBox = ({ label, checkData, onClick, filter }) => {
  return html`
    <div class="filter-checkbox-block">
      <div class="filter-header">
        <h3>${label}</h3>
        <button class="show-more">نمایش بیشتر</button>
      </div>
      <div class="filter-checkboxs">
        ${checkData
          .map((item) => {
            return html`
              <label>
                <input
                  type="checkbox"
                  class="category-checkbox"
                  value="${item.value}"
                  ${filter.includes(item.value) ? "checked" : ""}
                  onclick=${(event) => {
                    const parent = event.target.closest(
                      ".filter-checkbox-block",
                    );

                    const selectedCategories = [
                      ...parent.querySelectorAll(".category-checkbox:checked"),
                    ].map((item) => item.value);

                    onClick(selectedCategories);
                  }}
                />
                ${item.text}
              </label>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
};
