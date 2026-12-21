
// routing

// import { creatBrowserRouter, useNavigation } from "./package/router/router.js";
import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import { BasketPage, LandingPage, loginPage, productPage, rigesterPage } from "./pages/index.js";
import { creatDataBase } from "./services/store.js";


const navigation=useNavigation()
// navigation("/")

creatDataBase()

createBrowserRouter([
    {path:"/",element:()=>LandingPage({text:"landing page..."})},
    {path:"/product",element:()=>productPage()},
    {path:"/auth/login",element:()=>loginPage()},
    {path:"/auth/rigester",element:()=>rigesterPage()},
    {path:"/basket",element:()=>BasketPage()},
    
]) 