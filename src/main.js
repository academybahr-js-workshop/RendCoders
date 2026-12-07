
// routing

// import { creatBrowserRouter, useNavigation } from "./package/router/router.js";
import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import { LandingPage, loginPage, rigesterPage } from "./pages/index.js";

// const navigation=useNavigation()
// navigation("/")


createBrowserRouter([
    {path:"/",element:()=>LandingPage({text:"landing page..."})},
    {path:"/auth/login",element:()=>loginPage()},
    {path:"/auth/rigester",element:()=>rigesterPage()},
    
]) 