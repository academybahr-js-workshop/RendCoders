import {
  categoriesGrid,
  customBtn,
  CustomInput,
  MainPagesLayout,
  ProductCardjson,
  shoppingBagCard,
  shoppingBagDetail,
} from "../../components/index.js";
import { html } from "../../package/events/index.js";
import { useTranslations } from "../../package/i18n/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { useSearchParams } from "../../package/router/router.js";

injectStyle("./src/pages/BasketPage/BasketPage.css");

const BasketPage = () => {
  const card = JSON.parse(localStorage.getItem("shoppingCard")) || [];

  const productcard = card
    .map((cardItem) => {
      const product = ProductCardjson.find(
        (item) => item.id === Number(cardItem.id),
      );

      return product
        ? {
            ...product,
            count: cardItem.count || 1,
            size: cardItem.size,
            color: cardItem.color,
          }
        : null;
    })
    .filter(Boolean);

  // تعداد محصول
  const totalQuantity = productcard.reduce((sum, item) => {
    return sum + Number(item.count);
  }, 0);

  // مبلغ کل
  const shoppingFactor = () => {
    const totalPrice = productcard.reduce((sum, item) => {
      return sum + Number(item.price) * Number(item.count || 1);
    }, 0);

    return totalPrice.toLocaleString("fa-IR") + " تومان";
  };

  //  deleteدکمه ی
  const deleteItem = (item) => {
    const updatedCard = card.filter(
      (product) => Number(product.id) !== Number(item.id),
    );

    localStorage.setItem("shoppingCard", JSON.stringify(updatedCard));

    window.location.reload();
  };

  // translate
  const translateBasket=useTranslations("basket") 
  const translateBasketSlider=useTranslations("basket.minislider")   

  return MainPagesLayout({
    children: html`
      <div class="basket-page">
        <div class="main-basket">
          <div class="right-basket">
            <span class="right-basket-lable">${translateBasket("rightLabel")}</span>
            <div class="right-basket-products">
              ${productcard.map((item) => shoppingBagCard(item, deleteItem))}
            </div>
          </div>

          <div class="left-basket">
            <span class="left-basket-lable">${translateBasket("leftLabel")}</span>

            <div class="left-basket-details">
              <div class="shopping-bag-count">${totalQuantity} ${translateBasket("productCount")}</div>
              <div class="left-basket-details-products">
                ${productcard.map((item) => shoppingBagDetail(item))}
              </div>
              <div class="left-basket-details-input">
                ${CustomInput({
                  containerWidth: "100%",
                  placeholder: translateBasket("placeholderOff"),
                  type: "text",
                  name: "offBasket",
                })}
              </div>
              <div class="left-basket-details-factor-border"></div>
              <div class="left-basket-details-factor">
                <div class="left-basket-details-factor-title">
                  <span>${translateBasket("totalPrice")}</span>
                </div>
                <div class="left-basket-details-factor-price">
                  ${shoppingFactor()}
                </div>
              </div>
            </div>

            ${customBtn({
              type: "submit",
              classname: "left-basket-details-btn",
              text: translateBasket("btnOrder"),
              onclick: () => {},
            })}
          </div>
        </div>
        <div class="basket-page-slider">
          ${categoriesGrid({
            righttitle: translateBasketSlider("title"),
            lefttitle: translateBasketSlider("showMore"),
            sliderTitle: "شومیز",
          })}
        </div>
      </div>
    `,
  });
};
export default BasketPage;
