import { html } from "../../package/events/index.js";
import { useTranslations } from "../../package/i18n/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";

injectStyle("./src/components/checkBox/checkBox.css");

const openFilters = {};

export const checkBox = ({ label, checkData, onClick, filter }) => {


      const translateFilter=useTranslations("productPage.filterSide")

      
  const isOpen = openFilters[label] || false;

  return html`
    <div class="filter-checkbox-block ${isOpen ? "open" : ""}">
      <div
        class="filter-header"
        onclick=${(event) => {
          const parent = event.target.closest(".filter-checkbox-block");

          const isOpen = parent.classList.toggle("open");

          openFilters[label] = isOpen;
        }}
      >
        <h3>${label}</h3>
        <button class="show-more">${translateFilter("showMore")}</button>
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
