import { AppSlider, AppSliderItem } from "../../package/slider/AppSlider.js";
import { useState } from "../../package/state/index.js";
import {
  categoriesGrid,
  landingBanerSlider,
  MainPagesLayout,
  AppFooter,
  AppHeader,
  ProductBasicInfo,
  ImageGallery,
  ProductReview,
  ProductCardjson,
  RelatedProductsSlider,
  RecommendedProductsSlider,
  landingTitle,
} from "../../components/index.js";
// import { ProductCardjson } from "../../components/index.js";
import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { useSearchParams } from "../../package/router/router.js";
import { useTranslations } from "../../package/i18n/index.js";

injectStyle("./src/pages/ProductDetail/ProductDetail.css");

let currentProduct = null;

export function ProductDetail(productId) {


  const searchParams = useSearchParams();
  productId = searchParams.get("productId");

  currentProduct = ProductCardjson.find((x) => x.id === parseInt(productId));
  console.log(currentProduct.picture);

  const related = ProductCardjson.filter(
    (el) =>
      el.productType === currentProduct.productType &&
      el.category === currentProduct.category &&
      el.id !== currentProduct.id,
  );
  const recommended = ProductCardjson.filter(
    (el) =>
      el.productType !== currentProduct.productType &&
      el.category === currentProduct.category &&
      el.id !== currentProduct.id,
  );
  // const related = ProductCardjson.filter(
  //   (el) => el.productType === currentProduct.productType,
  // );


  // translate

    const translateDetailSlider=useTranslations("detailPage.minisliders")   


    return MainPagesLayout({
    children: html`
      <main class="product-detail">
        <div class="product-main-info">
          ${ImageGallery([currentProduct.picture])}
          ${ProductBasicInfo(currentProduct)}
        </div>
        
        ${ProductReview(currentProduct)}

       
      
         ${landingTitle({rightTitle:translateDetailSlider("titleOne"),leftTitle:translateDetailSlider("showMore")})}
        ${RelatedProductsSlider(related)}

        ${landingTitle({rightTitle:translateDetailSlider("titleTwo"),leftTitle:translateDetailSlider("showMore")})}
        ${RecommendedProductsSlider(recommended)}
      </main>
    `,
  });
}
  // <div class="related-products-title">
  //         <h2>محصولات مشابه</h2>
  //         <span>مشاهده بیشتر</span>
  //       </div>
    // <div class="recommended-products-title">
          // <h2>محصولات پیشنهادی</h2>
          // <span>مشاهده بیشتر</span>
        // </div>