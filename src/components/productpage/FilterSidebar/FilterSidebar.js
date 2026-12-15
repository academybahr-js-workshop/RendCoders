import { html } from "../../../package/events/index.js"
import { injectStyle } from "../../../package/inject-style/injectStyle.js"

injectStyle("./src/components/productpage/FilterSidebar/FilterSidebar.css") 

 export  const FilterSidebar=(filter,category)=>{


        return(html`
            
            <div class="filter-sidebar">

               <div class="filter-block">
                    <div class="filter-header">
                        <h3>دسته‌بندی</h3>
                        <button>نمایش بیشتر</button>
                    </div>
                    <lable><input type="checkbox" class="category-checkbox" value="زنانه"${filter.category.includes("زنانه") ? "checked" : ""}> زنانه</lable>
                    <lable><input type="checkbox" class="category-checkbox" value="مردانه"  ${filter.category.includes("مردانه") ? "checked" : ""} >مردانه </lable>
                    <lable><input type="checkbox" class="category-checkbox" value="دخترانه"${filter.category.includes("دخترانه") ? "checked" : ""} > دخترانه</lable>
                    <lable><input type="checkbox" class="category-checkbox" value="پسرانه"${filter.category.includes("پسرانه") ? "checked" : ""}>  پسرانه</lable>
                    <lable><input type="checkbox" class="category-checkbox" value="کفش"${filter.category.includes("کفش") ? "checked" : ""} > کفش</lable>
                </div>

                <div class="filter-block">
                    <div class="filter-header">
                        <h3>برندها</h3>
                        <button>نمایش بیشتر</button>
                    </div>
                    <lable><input type="checkbox" class="brand-checkbox" value="Lc Waikiki" ${filter.brand.includes("Lc Waikiki") ? "checked" : ""}>Lc Waikiki</lable>
                    <lable><input type="checkbox" class="brand-checkbox" value="Koton"  ${filter.brand.includes("Koton") ? "checked" : ""}>Koton</lable>
                    <lable><input type="checkbox" class="brand-checkbox" value="Mavi"  ${filter.brand.includes("Mavi") ? "checked" : ""}>Mavi</lable>
                    <lable><input type="checkbox" class="brand-checkbox" value="Defacto"  ${filter.brand.includes("Defacto") ? "checked" : ""}>Defacto</lable>
                    <lable><input type="checkbox" class="brand-checkbox" value="Colin's"  ${filter.brand.includes("Colin's") ? "checked" : ""}>Colin's</lable>
                </div>

                <div class="filter-block">
                    <div class="filter-header">
                        <h3>سایزها</h3>
                        <button>نمایش بیشتر</button>
                    </div>
                    <Label><input type="checkbox" class="size-checkbox" value="32-34" ${filter.size.includes("32-34") ? "checked" : ""}>32-34</Label>
                    <label><input type="checkbox" class="size-checkbox" value="36-38" ${filter.size.includes("36-38") ? "checked" : ""}>36-38</label>
                    <label><input type="checkbox" class="size-checkbox" value="40-42" ${filter.size.includes("40-42") ? "checked" : ""}>40-42</label>
                    <label><input type="checkbox" class="size-checkbox" value="44-46" ${filter.size.includes("44-46") ? "checked" : ""}>44-46</label>
                    <label><input type="checkbox" class="size-checkbox" value="48-50" ${filter.size.includes("48-50") ? "checked" : ""}>48-50</label>
                </div>
                

                <div class="filter-block ">
                    <h3>قیمت</h3>
                    <lable class="price-holder">
                        <input type="range" id="filter-price" min="0" step="100000" max="80000000" value="${filter.price}">
                        <output id="price-out"> ${filter.price}تومان</output>
                    </lable>
                </div>
            
            </div>
            
            
            
            
            
            `)
    }
 


    
          
        
        
        

