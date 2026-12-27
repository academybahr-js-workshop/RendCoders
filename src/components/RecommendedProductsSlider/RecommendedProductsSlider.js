import { AppSlider, AppSliderItem } from "../../package/slider/AppSlider.js";
import { creatProductCard } from "../creatProductCard/creatProductCard.js";

export function RecommendedProductsSlider(recommended) {
  const sliderItems = recommended
    .map((item) =>
      AppSliderItem({
        cardWidth: "302px",
        children: creatProductCard(item),
      }),
    )
    .join("");
  return AppSlider({
    children: sliderItems,
    itemLength: recommended.length,
    sliderName: "recommended-products-slider",
    leftBtnClass: "recommended-products-left-btn",
    rightBtnClass: "recommended-products-right-btn",
    viewGap: 25,
    moveNumber: 10,
    posChar: "%",
  });
}
