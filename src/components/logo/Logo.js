import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { useNavigation } from "../../package/router/router.js"

injectStyle("./src/components/logo/logo.css")

export const Logo = ({onClick}) => {
   const navigation=useNavigation()
    return (html`
        <button class="logo" onclick=${() => onClick(navigation("/"))}>
            <img src="./src/assets/icons/logo.svg" class="logo-image" />
             <img src="./src/assets/icons/logo-dark.png" class="logo-image-hide" />
            <span class="logo-text">لوگو</span>
        </button>
    `)
}