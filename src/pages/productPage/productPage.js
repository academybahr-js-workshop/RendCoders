import {
  checkBox,
  creatProductCard,
  FilterSidebar,
  MainPagesLayout,
  productjsonAll,
  productPageCards,
  PriceFilter,
  SortHeader,
  Pagination,
} from "../../components/index.js";
import { html } from "../../package/events/index.js";
import { useTranslations } from "../../package/i18n/index.js";
import { injectStyle } from "../../package/inject-style/injectStyle.js";
import { useSearchParams } from "../../package/router/router.js";
import { useState } from "../../package/state/index.js";
import { getProductByFiltering } from "../../services/api/product.api.js";

injectStyle("./src/pages/productPage/productPage.css");

const productPage = () => {

  // translate

  
    const translateFilter=useTranslations("productPage.filterSide")




  const searchParams = useSearchParams();

  const [searchParamsState, setSearchParamsState] = useState({
    search: searchParams.get("search"),
    category: searchParams.get("category")
      ? [searchParams.get("category")]
      : [],
    brand: [],
    size: [],
    price: 80000000,
  });

  const [products, setProducts] = useState(
    getProductByFiltering(searchParamsState),
  );
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const checkDataCategory = [
    { id: 1, text: translateFilter("textWoman"), value: "زنانه" },
    { id: 2, text: translateFilter("textMan"), value: "مردانه" },
    { id: 3, text: translateFilter("textGirl"), value: "دخترانه" },
    { id: 4, text: translateFilter("textBoy"), value: "پسرانه" },
  ];

  const checkDataBrand = [
    { id: 1, text: "Lc Waikiki", value: "Lc Waikiki" },
    { id: 2, text: "Koton", value: "Koton" },
    { id: 3, text: "Mavi", value: "Mavi" },
    { id: 4, text: "Defacto", value: "Defacto" },
    { id: 5, text: "Colin's", value: "Colin's" },
  ];

  const checkDataSize = [
    { id: 1, text: "S", value: "S" },
    { id: 2, text: "M", value: "M" },
    { id: 3, text: "L", value: "L" },
    { id: 4, text: "XL", value:"XL"},
  ];

  const updateParamsHelper = (dynamicKey, dynamicValue) => {
    searchParams.set(dynamicKey, dynamicValue);

    setSearchParamsState({
      ...searchParamsState,
      [dynamicKey]: dynamicValue,
    });
  };

  const checkClickHandler = (filterName, selectedItems) => {
    const newState = {
      ...searchParamsState,
      [filterName]: selectedItems,
    };

    setSearchParamsState(newState);

    searchParams.set(filterName, selectedItems.join(","));

    const filterResult = getProductByFiltering(newState);

    setProducts(filterResult);
  };

  const searchInputHandler = (value) => {
    const newState = {
      ...searchParamsState,
      search: value,
    };

    setSearchParamsState(newState);

    searchParams.set("search", value);

    const filterResult = getProductByFiltering(newState);
    setProducts(filterResult);
  };

  const sortHandler = (sortType) => {
    const sortedProducts = [...products];

    if (sortType === "cheapest") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (sortType === "expensive") {
      sortedProducts.sort((a, b) => b.price - a.price);
    } else if (sortType === "newest") {
      sortedProducts.sort((a, b) => b.id - a.id);
    }

    setProducts(sortedProducts);
    setCurrentPage(1);
  };




  return MainPagesLayout({
    children: html`
      <div class="product-page">
        ${SortHeader({
          searchValue: searchParamsState.search || "",
          onSearch: searchInputHandler,
          onSort: sortHandler,
        })}
        <div class="product-content">
          <div class="product-page-side-right-filter">
            ${checkBox({
              label: translateFilter("LabelCategory"),
              checkData: checkDataCategory,
              filter: searchParamsState.category,

              onClick: (item) => {
                checkClickHandler("category", item);
              },
            })}
            ${checkBox({
              label: translateFilter("LabelBrand"),
              checkData: checkDataBrand,
              filter: searchParamsState.brand,
              onClick: (item) => {
                checkClickHandler("brand", item);
                // فعلاً خالی
              },
            })}
            ${checkBox({
              label: translateFilter("LabelSize"),
              checkData: checkDataSize,
              filter: searchParamsState.size,
              onClick: (item) => {
                checkClickHandler("size", item);
                // فعلاً خالی
              },
            })}
            ${PriceFilter(searchParamsState, (newValues) => {
              console.log("مقدار دریافتی:", newValues);

              const newState = {
                ...searchParamsState,
                ...newValues,
              };

              setSearchParamsState(newState);

              searchParams.set("price", newState.price);

              const filterResult = getProductByFiltering(newState);
              setProducts(filterResult);
            })}
          </div>

          <div class="product-page-side-left-cards">
            ${currentProducts
              .map((item) => {
                return `
                             
                 ${creatProductCard(item)}                            
                            `;
              })
              .join("")}
          </div>
        </div>
        <div class="product-pagination">
          ${Pagination(currentPage, totalPages, (page) => {
            setCurrentPage(page);
          })}
        </div>
      </div>
    `,
  });
};
export default productPage;

//  ${checkBox({label:"برندها",checkData:checkDataBrand ,onClick:(item)=>{clickHandler(item)}})}
// ${checkBox({label:"سایزها",checkData:checkDatasize ,onClick:(item)=>{clickHandler(item)}})}

// const filterproducts=productjsonAll.filter((product)=>{
//   if(queryParamsState.category && product.category !== queryParamsState.category){

//     return false;
//   }
//   if(queryParamsState.brand && product.brand !== queryParamsState.brand){

//     return false;
//   }
//   if(queryParamsState.size && product.size !== queryParamsState.size){

//     return false;
//   }
//   if(queryParamsState.search && !product.title.includs(queryParamsState.search)){

//     return false;
//   }
// return true;

// })

// const searchInputHandler = (value) => {
//   const newState = {
//     ...searchParamsState,
//     search: value,
//   };

//   setSearchParamsState(newState);

//   const filterResult = getProductByFiltering(newState);

//   setProducts(filterResult);
// };

// const checkClickHandler = (selectedCategories) => {
//   updateParamsHelper("category", selectedCategories);

//   const filterResult = getProductByFiltering({
//     ...searchParamsState,
//     category: selectedCategories,
//   });

//   setProducts(filterResult);
// };

// const checkClickHandler = (value) => {
//   updateParamsHelper("category", value.value);

//   const filterResult = getProductByFiltering({
//     ...searchParamsState,
//     category: value.value,
//   });
//   setProducts(filterResult);
// };
// const searchInputHandler = (value) => {
//   updateParamsHelper("search", value);

//   const filterResult = getProductByFiltering({
//     ...searchParamsState,
//     search: value,
//   });
//   setProducts(filterResult);
// };

// console.log("searchParamsState=>", searchParamsState);

// const checkClickHandler = (filterName, selectedItems) => {
//   const newState = {
//     ...searchParamsState,
//     [filterName]: selectedItems,
//   };

//   setSearchParamsState(newState);

//   const filterResult = getProductByFiltering(newState);

//   setProducts(filterResult);
// };
