// routing


import { setInitialLocale, useGetLocale } from "./package/i18n/index.js";
import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import {
  BasketPage,
  LandingPage,
  loginPage,
  productPage,
  rigesterPage,
  ProductDetail,
} from "./pages/index.js";
import { creatDataBase } from "./services/store.js";

const navigation = useNavigation();
// navigation("/");

creatDataBase();




setInitialLocale("fa")

const locale = useGetLocale()

console.log("locale==>",locale)

document.documentElement.dir = locale==="fa" ? "rtl" : "ltr"



createBrowserRouter([
  { path: "/", element: () => LandingPage({ text: "landing page..." }) },
  { path: "/product", element: () => productPage() },
  { path: "/auth/login", element: () => loginPage() },
  { path: "/auth/rigester", element: () => rigesterPage() },
  { path: "/basket", element: () => BasketPage() },
  { path: "/ProductDetail", element: () => ProductDetail(1) },
]);
