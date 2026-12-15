import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { Logo } from "../logo/Logo.js"

injectStyle("./src/components/auth/authLayout.css")

export const AuthLayout = ({title,subTitle,formChildren,rightText,leftText,rightTextonClick}) => {
    return (html`
        <div class="auth-layout">
            <div class="auth-layout-overlay"></div>
            <div class="auth-pages-form-controller">
                <div class="auth-pages-logo-control">${Logo({})}</div>
                <div class="auth-pages-title-control">
                <h3 class="auth-pages-title">${title}</h3>
                <h6 class="auth-pages-subtitle">${subTitle}</h6>
            </div>
            <div class="auth-layout-form-control">${formChildren}</div>
            <div class="auth-layout-bottom-item-control">
                 <span class="auth-layout-bottom-right-text">${rightText}</span>
                 <span class="auth-layout-bottom-left-text" onclick=${()=>{rightTextonClick()}}>${leftText}</span>

            </div>       
            </div>
        </div>
    `)
}

// input formik component in formchilderen props for build 