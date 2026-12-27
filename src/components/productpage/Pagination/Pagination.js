import { injectStyle } from "../../../package/inject-style/injectStyle.js";

injectStyle("./src/components/productpage/Pagination/Pagination.css");

import { html } from "../../../package/events/index.js";

export const Pagination = (currentPage, totalPages, onPageChange) => {
  const visiblePageCount = Math.min(3, totalPages);

  const startPage = Math.max(
    1,
    Math.min(currentPage - 1, totalPages - visiblePageCount + 1),
  );
  return html`
    <div class="pagination">
      <button
        class="pagination-prev"
        ${currentPage === 1 ? "disabled" : ""}
        onclick=${() => {
          if (currentPage > 1) {
            onPageChange(currentPage - 1);
          }
        }}
      >
        <img src="./src/assets/icons/arrow-right.svg" />
      </button>
      ${Array.from({ length: visiblePageCount }, (_, index) => {
        const pageNumber = startPage + index;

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
      <button
        class="pagination-next"
        ${currentPage === totalPages ? "disabled" : ""}
        onclick=${() => {
          if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
          }
        }}
      >
        <img src="./src/assets/icons/arrow-left.svg" />
      </button>
    </div>
  `;
};
