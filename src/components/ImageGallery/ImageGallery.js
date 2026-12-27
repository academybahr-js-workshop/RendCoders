import { html } from "../../package/events/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";

injectStyle("./src/components/ImageGallery/ImageGallery.css");

export function ImageGallery(images = []) {
  if (images.length === 0)
    return html` <div class="gallery-placeholder">تصویری وجود ندارد</div>`;
  //   let imagePath = "./src/assets/images";

  const trackItemsHtml = images
    .map(
      (img, index) => `
        <div class="pic-items ${index === 0 ? "is-active" : ""}" data-index="${index}">
            <img src="${img}" alt="تصویر فرعی">
        </div>
    `,
    )
    .join("");

  setTimeout(() => {
    const holder = document.querySelector(".main-pic-holder");
    const image = document.querySelector("#product-main-image-view");
    const smallImages = document.querySelectorAll(".pic-items");
    if (!holder || !image) return;

    smallImages.forEach((smallImage) => {
      smallImage.addEventListener("click", () => {
        const clickedImage = smallImage.querySelector("img");

        image.src = clickedImage.src;
      });
    });

    // if (!holder || !image) return;

    let originalRect;

    holder.addEventListener("mouseenter", () => {
      originalRect = image.getBoundingClientRect();

      image.style.transformOrigin = "left top";
      image.style.transform = "scale(4)";
    });

    holder.addEventListener("mousemove", (event) => {
      if (!originalRect) return;

      const x =
        ((event.clientX - originalRect.left) / originalRect.width) * 100;

      const y =
        ((event.clientY - originalRect.top) / originalRect.height) * 100;

      image.style.transformOrigin = `${x}% ${y}%`;
      image.style.transform = "scale(4)";
    });
    holder.addEventListener("mouseleave", () => {
      image.style.transform = "scale(1)";
      image.style.transformOrigin = "center center";
      originalRect = null;
    });
  }, 100);

  return html`
    <div class="product-gallery">
      <div class="main-pic-holder">
        <img
          id="product-main-image-view"
          src="${images[0]}"
          alt="عکس اصلی محصول"
        />
      </div>
      <div class="pic-track">${trackItemsHtml}</div>
    </div>
  `;
}
