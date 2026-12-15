import { http } from "../interceptor/index.js";

// export const getProductByFiltering = (filterParams) => {
//   const { products } = JSON.parse(
//     localStorage.getItem("onlineShopInitialDatabase"),
//   );

//   let filteredProducts = [...products];

//   if (filterParams.search && filterParams.search.trim() !== "") {
//     const searchFilter = filterParams.search.toLowerCase().trim();

//     filteredProducts = filteredProducts.filter((product) =>
//       product.name.toLowerCase().includes(searchFilter),
//     );
//   }
//   const getProductByFiltering = (filterParams) => {
//     if (filterParams.category?.length > 0) {
//       filteredProducts = filteredProducts.filter((product) =>
//         filterParams.category.includes(product.category),
//       );
//     }
//   };

//   // if (filterParams.category) {
//   //     filteredProducts = filteredProducts.filter(product =>
//   //         product.category === filterParams.category
//   //     );
//   // }

//   return filteredProducts;
// };

// if (filterParams.category?.length > 0) {
//   filteredProducts = filteredProducts.filter((product) =>
//     filterParams.category.includes(product.category),
//   );
// }

// import { http } from "../interceptor/index.js";

export const getProductByFiltering = (filterParams) => {
  const { products } = JSON.parse(
    localStorage.getItem("onlineShopInitialDatabase"),
  );

  let filteredProducts = [...products];

  if (filterParams.search && filterParams.search.trim() !== "") {
    const searchFilter = filterParams.search.toLowerCase().trim();

    console.log("متن جستجو:", searchFilter);
    console.log("عنوان اولین محصول:", filteredProducts[0]?.title);

    filteredProducts = filteredProducts.filter((product) =>
      product.title.toLowerCase().includes(searchFilter),
    );
    console.log(
      "نتایج جستجو:",
      filteredProducts.map((p) => p.title),
    );
  }

  if (filterParams.category?.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      filterParams.category.includes(product.category),
    );
  }
  if (filterParams.brand?.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      filterParams.brand.includes(product.brand),
    );
  }

  if (filterParams.size?.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      filterParams.size.includes(product.size),
    );
  }

  // if (filterParams.price) {
  //   filteredProducts = filteredProducts.filter(
  //     (product) => product.price <= filterParams.price,
  //   );
  // }

  if (filterParams.price) {
    console.log("قبل از فیلتر:", filteredProducts.length);

    filteredProducts = filteredProducts.filter(
      (product) => Number(product.price) <= Number(filterParams.price),
    );
  }

  return filteredProducts;
};
