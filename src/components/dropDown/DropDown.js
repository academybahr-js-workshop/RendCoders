
import { html } from "../../package/events/index.js"
import { injectStyle } from "../../package/inject-style/injectStyle.js"
import { useState } from "../../package/state/index.js"


injectStyle("./src/components/dropDown/dropDown.css")

export const DropDown = ({value, data, onClick}) => {
    const [showFlagState, setShowFlagState] = useState(false)
    const [option, setOption] = useState(value)

    console.log("data ==>", data[0].text)

    return (html`
        <button class="drop-down-container">
            <span class="drop-down-text" onclick=${() => {setShowFlagState(!showFlagState)}}>${option}</span>
            ${showFlagState ? `<div class="drop-down-menu-container">
                ${
                    data.map((item, index) => {
                        return (html`
                            <span
                                class="${option == item.text ? "menu-item-active" : "menu-item-inactive"}"
                                onclick=${() => {
                                    setOption(item.text)
                                    setShowFlagState(false)
                                    onClick?.(item)
                                }}
                            >${item.text}</span>
                        `)
                    }).join("")
                }
            </div>` : ""}
        </button>
    `)
}