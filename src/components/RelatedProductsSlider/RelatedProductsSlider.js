import { AppSlider, AppSliderItem } from "../../package/slider/AppSlider.js";
import { creatProductCard } from "../creatProductCard/creatProductCard.js";

export function RelatedProductsSlider(related) {
  const sliderItems = related
    .map((item) =>
      AppSliderItem({
        cardWidth: "302px",
        children: creatProductCard(item),
        // gap: "24px",
      }),
    )
    .join("");
  return AppSlider({
    children: sliderItems,
    itemLength: related.length,
    sliderName: "related-products-slider",
    leftBtnClass: "related-products-left-btn",
    rightBtnClass: "related-products-right-btn",
    viewGap: 25,
    moveNumber: 10,
    posChar: "%",
  });
}
