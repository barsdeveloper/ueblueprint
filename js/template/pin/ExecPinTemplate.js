import { html } from "lit"
import SVGIcon from "../../SVGIcon.js"
import PinTemplate from "./PinTemplate.js"

export default class ExecPinTemplate extends PinTemplate {

    renderIcon() {
        return SVGIcon.execPin
    }

    renderName() {
        const pinName = this.element.entity.PinName?.toString()
        if (!this.element.entity.PinFriendlyName && (pinName === "execute" || pinName === "then")) {
            return html``
        }
        return html`<span class="ueb-pin-name ueb-ellipsis-nowrap-text">${this.element.getPinDisplayName()}</span>`
    }
}
