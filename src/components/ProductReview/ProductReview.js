import { injectStyle } from "../../package/inject-style/injectStyle.js";

injectStyle("./src/components/ProductReview/ProductReview.css");

export function ProductReview(props) {
  return `
        <div class="product-tabs-section">
            <div class="tab-buttons-bar">
                <h2  class="tab-button1" class="is-active" data-tab="0"> توضیحات محصول</h2>
                <h2  class="tab-button2" data-tab="1">نظرات کاربر</h2>
            </div>

            <div class="tab-panel is-active">
                 <p>${props.description}</p>
            </div>
        </div>
    `;
}
