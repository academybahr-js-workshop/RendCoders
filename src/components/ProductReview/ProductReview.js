// import { injectStyle } from "../../package/inject-style/injectStyle.js";
// import { html } from "../../package/events/index.js";

// injectStyle("./src/components/ProductReview/ProductReview.css");

// export function ProductReview(props) {
//   return `
//         <div class="product-tabs-section">
//             <div class="tab-buttons-bar">
//                 <h2  class="tab-button1 is-active" data-tab="0"> توضیحات محصول</>
//                 <h2  class="tab-button2" data-tab="1">نظرات کاربران</h2>
//             </div>

//             <div class="tab-panel is-active">
//                  <p>${props.description}</p>
//             </div>
//         </div>
//     `;
// }

import { html } from "../../package/events/index.js";
import { useTranslations } from "../../package/i18n/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";

injectStyle("./src/components/ProductReview/ProductReview.css");

export function ProductReview(props) {

   const translateDetail=useTranslations("detailPage") 

  const changeTab = (event, element) => {
    const selectedTab = element.dataset.tab;

    const tabButtons = document.querySelectorAll(".tab-button");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach((button) => {
      button.classList.remove("is-active");
    });

    tabPanels.forEach((panel) => {
      panel.classList.remove("is-active");
    });

    element.classList.add("is-active");

    document
      .querySelector(`[data-panel="${selectedTab}"]`)
      .classList.add("is-active");
  };

  return html`
    <div class="product-tabs-section">
      <div class="tab-buttons-bar">
        <h2 class="tab-button is-active" data-tab="0" onclick=${changeTab}>
      ${translateDetail("cardDescription")}
        </h2>

        <h2 class="tab-button" data-tab="1" onclick=${changeTab}>
             ${translateDetail("userReviews")}
        </h2>
      </div>

      <div class="tab-content">
        <div class="tab-panel is-active" data-panel="0">
          <p>${props.description}</p>
        </div>

        <div class="tab-panel " data-panel="1">
          <div class="reviews-list">
            <!-- نظرات ثبت شده اینجا نمایش داده می‌شوند -->
          </div>

          <div class="review-form-section">
            <h3>ثبت دیدگاه جدید</h3>

            <form class="review-form">
              <label>عنوان دیدگاه</label>
              <input
                type="text"
                class="review-title"
                name="title"
                placeholder="عنوان دیدگاه خود را درباره این محصول بنویسید..."
              />

              <label>متن دیدگاه</label>
              <textarea
                id="review-comment"
                name="comment"
                placeholder="نظر خود را درباره این محصول بنویسید..."
              ></textarea>

              <button type="submit" class="submit-review-btn">ثبت نظر</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;
}
