import { injectStyle } from "../../../package/inject-style/injectStyle.js";

injectStyle("./src/components/productpage/Pagination/Pagination.css");

import { html } from "../../../package/events/index.js";

export const Pagination = (currentPage, totalPages, onPageChange) => {
  return html`
    <div class="pagination">
      ${Array.from({ length: totalPages }, (_, index) => {
        const pageNumber = index + 1;

        return html`
          <button
            class="${currentPage === pageNumber ? "active" : ""}"
            data-page="${pageNumber}"
            onclick=${() => {
              onPageChange(pageNumber);
            }}
          >
            ${pageNumber}
          </button>
        `;
      }).join("")}
    </div>
  `;
};
