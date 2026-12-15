export function ProductCard(props) {
  return `
        <div class="product-card-container">
            <div class="product-card-container__image">
                <img src="${props.picture}">
                <div class="icon">
                    <img src="/src/assets/icon/poker-hearts-line.png">
                </div>
            </div>
            <div class="product-card-container__info">
                <span class="product-card-container__title">${props.title}</span>
                <span class="product-card-container__price">${props.price}تومان</span>
            </div> 
        
        </div>
    `;
}
