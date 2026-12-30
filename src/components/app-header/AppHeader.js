import { html } from "../../package/events/index.js"
import { updateLocale, useGetLocale, useTranslations } from "../../package/i18n/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { useNavigation } from "../../package/router/router.js"
import { useState } from "../../package/state/index.js"
import { CustomInput } from "../customInput/CustomInput.js"
import { DropDown } from "../dropDown/DropDown.js"
import { iconComp } from "../IconComp/iconComp.js"
import { Logo } from "../logo/Logo.js"
import { appNavigation } from "../navigation/AppNavigation.js"

injectStyle("./src/components/app-header/appHeader.css")

export const AppHeader=()=>{  

     const navigation= useNavigation()


 const locale = useGetLocale()


 console.log("useGetLocale=>",locale)

 



    const dropDownData = [
        {value: "fa", text: "فارسی"},
        {value: "en", text: "انگلیسی"}
    ]

 

    // search

//  let searchValue = ""

  const [searchValue, setSearchValue] = useState("");

  const clickSearchHandler = (item) => {

navigation(`/product?search=${encodeURIComponent(item)}`);
};


//    darkmood
    const clickDarkModeHandler=()=>{
        document.body.classList.toggle("dark")
        const darkmood=document.querySelector(".dark-mood-btn2")
        const lightmood=document.querySelector(".dark-mood-btn")
        const darklogo=document.querySelector(".logo-image-hide")
        const lightlogo=document.querySelector(".logo-image")
        const darkBasket=document.querySelector(".basket-dark")
        const lightBasket=document.querySelector(".basket-light")
         const darkBaskettwo=document.querySelector(".basket-dark-two")
        const lightBaskettwo=document.querySelector(".basket-light-two")
        
        if(darkmood && lightmood){
             darkmood.classList.toggle("show");
             lightmood.classList.toggle("hide");
             darklogo.classList.toggle("show");
             lightlogo.classList.toggle("hide");
             darkBasket.classList.toggle("show");
             lightBasket.classList.toggle("hide");
             darkBaskettwo.classList.toggle("show");
             lightBaskettwo.classList.toggle("hide");
          
            console.log("darkmood==>",darkBasket )
            
        }}    
    //   end darkmood


     // translate
     const translateSearch=useTranslations("header.input")    
     const translateNavigation=useTranslations("header.navigation")    
     const translateLogin=useTranslations("header.login")  
    
    const navigationData=[
        {text:translateNavigation("home"), link:"/"},
        {text:translateNavigation("products"),link:"/product"},
        // {text:"مردانه",link:"/product-List"},
        // {text:"جدیدترین ها",link:"/product-List"},
        // {text:"فروش ویژه",link:"/product-List"},
    ]
    return(
    html`
    <div class="app-header">
      <div class="holder">
        <div class="top">
            <div class="logo-header">
            ${Logo({})}
            ${DropDown({ data: dropDownData,
                    value: locale != "" ? dropDownData.find((item) => item.value == locale).text : dropDownData[0].text,
                   onClick: (item) => {updateLocale(item.value)}})}
            
            
            </div>

           <div class="search-header" > 
           ${CustomInput({
            containerWidth:"100%",
            type:"text",
            name: "header-search",
            placeholder:translateSearch("placeholder"),
            rightIcon:"./src/assets/icons/search.svg", 
            onRightIconClick:()=>clickSearchHandler(searchValue), 
            onInput: (value) => {
            setSearchValue(value);
               }
                
              })}</div> 


            <button class="dark-mood-btn" onclick=${()=>clickDarkModeHandler()}><img src="./src/assets/icons/darkmood2.png" /></button>
            <button class="dark-mood-btn2" onclick=${()=>clickDarkModeHandler()}><img src="./src/assets/icons/darkmood1.png" /></button>
           <button class="login-btn" onclick=${()=>navigation("/auth/login")}> ${translateLogin("loginbtn")}</button>

         </div>
        <div class="bottom">
        <div class="responsive-mobile">
                    <button class="responsive-btn" onclick=${()=>clickHandler()} > <img src="./src/assets/icons/menu-line.svg" /></button>
                    <div class="responsive-btn-menu-span" >
                    <div class="responsive-btn-menu-span-landing" onclick=${()=>navigation("/")}>صفحه اصلی</div>
                    <div class="responsive-btn-menu-span-product" onclick=${()=>navigation("/product")}>محصولات</div>
             </div>
            </div>
        <div class="right">
            ${appNavigation({dataNavigation:navigationData})}
            
        </div>
        <div class="middel"></div>   
        
        <div class="left">
        <div class="basket">
         <div class="basket-one"  onclick=${()=>navigation("/basket")}>
            <img src="./src/assets/icons/basket-light.png"   class="basket-light" />
            <img src="./src/assets/icons/basket-dark.png"   class="basket-dark" />
          </div>
         
         <div class="basket-two"  onclick=${()=>navigation("/basket")}> 
         
          <img src="./src/assets/icons/basket-light.png"   class="basket-light-two" />
          <img src="./src/assets/icons/basket-dark.png"   class="basket-dark-two" />
         </div>
        </div>
       
        </div>
     </div>
     </div>
    </div>
    `
    )

}



 
// ${iconComp({src:"./src/assets/icons/color.svg",onClick:clickDarkModeHandler(console.log("al")),size:"30"})}