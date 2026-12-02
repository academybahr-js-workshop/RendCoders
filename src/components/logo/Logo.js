import { html } from "../../package/events/index.js"

export const Logo = ({onClick}) => {
    return (html`
        <button class="logo" onclick=${() => onClick?.()}>
            <img src="./src/assets/photos/logo.svg" class="logo-image" />
            <span class="logo-text">لوگو</span>
        </button>
    `)
}