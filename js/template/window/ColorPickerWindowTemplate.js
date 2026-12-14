import { html } from "lit"
import { styleMap } from "lit/directives/style-map.js"
import Configuration from "../../Configuration.js"
import LinearColorEntity from "../../entity/LinearColorEntity.js"
import NumberEntity from "../../entity/NumberEntity.js"
import Utility from "../../Utility.js"
import WindowTemplate from "./WindowTemplate.js"

export default class ColorPickerWindowTemplate extends WindowTemplate {

    static #hueGradient = "linear-gradient(to right, #f00 0%, #ff0 16.666%, #0f0 33.333%, #0ff 50%, #00f 66.666%, #f0f 83.333%, #f00 100%)"

    #hexHandler =
        /** @param {(v: Number) => void} setter */
        setter =>
            /** @param {UIEvent} v */
            v => {
                const parsed = parseInt(Utility.clearHTMLWhitespace(/** @type {HTMLElement} */(v.target).innerHTML), 16)
                if (!isNaN(parsed)) {
                    setter(parsed)
                    this.element.requestUpdate()
                }
            }

    #doOnEnter =
        /** @param {(e: UIEvent) => void} action */
        action =>
            /** @param {KeyboardEvent} e */
            e => {
                if (e.code == "Enter") {
                    e.preventDefault()
                    action(e)
                }
            }

    #color = new LinearColorEntity()
    get color() {
        return this.#color
    }
    set color(value) {
        if (value.toNumber() != this.color?.toNumber()) {
            this.element.requestUpdate("color", this.#color)
            this.#color = value
        }
    }

    #fullColor = new LinearColorEntity()
    get fullColor() {
        return this.#fullColor
    }

    /** @type {LinearColorEntity} */
    #initialColor
    get initialColor() {
        return this.#initialColor
    }

    #tempColor = new LinearColorEntity()

    #colorHexReplace(channel, value, opaque = false) {
        const colorHex = this.color.toRGBAString()
        const result = `${colorHex.substring(0, 2 * channel)}${value}${colorHex.substring(2 + 2 * channel)}`
        return opaque ? `${result.substring(0, 6)}FF` : result
    }

    #channelGradient(channel, opaque = true) {
        return `linear-gradient(to right, #${this.#colorHexReplace(channel, "00", opaque)}, #${this.#colorHexReplace(channel, "ff", opaque)})`
    }

    /** @param {WindowElement} element */
    initialize(element) {
        super.initialize(element)
        this.#initialColor = this.element.windowOptions.getPinColor()
        this.color.setFromHSVA(...this.#initialColor.toHSVA())
        this.fullColor.setFromHSVA(this.color.H.value, 1, 1, 1)
    }

    /** @param {PropertyValues} changedProperties */
    firstUpdated(changedProperties) {
        super.firstUpdated(changedProperties)
        const c = this.color
        /** @type {[String, (x: Number, y: Number) => void][]} */
        const bindings = [
            [".ueb-color-picker-wheel ueb-color-handler", (x, y) => c.setFromWheelLocation(x, y, c.V.value, c.A.value)],
            [".ueb-color-picker-saturation ueb-ui-slider", (_x, y) => c.setFromHSVA(c.H.value, y, c.V.value, c.A.value)],
            [".ueb-color-picker-value ueb-ui-slider", (_x, y) => c.setFromHSVA(c.H.value, c.S.value, y, c.A.value)],
            [".ueb-color-picker-r ueb-ui-slider", x => c.setFromRGBA(x, c.G.value, c.B.value, c.A.value)],
            [".ueb-color-picker-g ueb-ui-slider", x => c.setFromRGBA(c.R.value, x, c.B.value, c.A.value)],
            [".ueb-color-picker-b ueb-ui-slider", x => c.setFromRGBA(c.R.value, c.G.value, x, c.A.value)],
            [".ueb-color-picker-a ueb-ui-slider", x => c.setFromRGBA(c.R.value, c.G.value, c.B.value, x)],
            [".ueb-color-picker-h ueb-ui-slider", x => c.setFromHSVA(x, c.S.value, c.V.value, c.A.value)],
            [".ueb-color-picker-s ueb-ui-slider", x => c.setFromHSVA(c.H.value, x, c.V.value, c.A.value)],
            [".ueb-color-picker-v ueb-ui-slider", x => c.setFromHSVA(c.H.value, c.S.value, x, c.A.value)],
        ]
        bindings.forEach(([selector, update]) => {
            /** @type {IDraggableControlElement} */(this.element.querySelector(selector))
                .template.locationChangeCallback = (x, y) => {
                    update(x, y)
                    this.element.requestUpdate()
                }
        })
    }

    /** @param {Number} channel */
    renderSlider(channel) {
        const c = this.color
        const sliders = [
            ["r", c.R.value, this.#channelGradient(0)],
            ["g", c.G.value, this.#channelGradient(1)],
            ["b", c.B.value, this.#channelGradient(2)],
            ["a", c.A.value, `${this.#channelGradient(3, false)}, ${Configuration.alphaPattern}`],
            ["h", c.H.value * 360, ColorPickerWindowTemplate.#hueGradient],
            ["s", c.S.value, (() => {
                const start = (this.#tempColor.setFromHSVA(c.H.value, 0, c.V.value, 1), this.#tempColor.toRGBAString())
                const end = (this.#tempColor.setFromHSVA(c.H.value, 1, c.V.value, 1), this.#tempColor.toRGBAString())
                return `linear-gradient(to right,#${start},#${end})`
            })()],
            ["v", c.V.value, `linear-gradient(to right, #000, #${this.fullColor.toRGBAString()})`],
        ]
        const [letter, value, background] = sliders[channel]
        return html`
            <div class="ueb-color-picker-${letter}">
                <span class="ueb-color-control-label">${letter.toUpperCase()}</span>
                <div>
                    <div class="ueb-horizontal-slider">
                        <span class="ueb-horizontal-slider-text"
                            .innerText="${NumberEntity.printNumber(Utility.roundDecimals(value, 3))}">
                        </span>
                        <ueb-ui-slider></ueb-ui-slider>
                    </div>
                    <div class="ueb-color-picker-gradient" style="background: ${background};"></div>
                </div>
            </div>
        `
    }

    renderContent() {
        this.fullColor.setFromHSVA(this.color.H.value, 1, 1, 1)
        const theta = this.color.H.value * 2 * Math.PI
        const style = {
            "--ueb-color-r": this.color.R.toString(),
            "--ueb-color-g": this.color.G.toString(),
            "--ueb-color-b": this.color.B.toString(),
            "--ueb-color-a": this.color.A.toString(),
            "--ueb-color-h": this.color.H.toString(),
            "--ueb-color-s": this.color.S.toString(),
            "--ueb-color-v": this.color.V.toString(),
            "--ueb-color-wheel-x": `${(this.color.S.value * Math.cos(theta) * 0.5 + 0.5) * 100}%`,
            "--ueb-color-wheel-y": `${(this.color.S.value * Math.sin(theta) * 0.5 + 0.5) * 100}%`,
        }
        const colorRGB = this.color.toRGBAString()
        const colorSRGB = this.color.toSRGBAString()
        const fullColorHex = this.fullColor.toRGBAString()
        const hexRGBHandler = this.#hexHandler(v => this.color.setFromRGBANumber(v))
        const hexSRGBHandler = this.#hexHandler(v => this.color.setFromSRGBANumber(v))
        return html`
            <div class="ueb-color-picker" style="${styleMap(style)}">
                <div class="ueb-color-picker-toolbar">
                    <div class="ueb-color-picker-theme"></div>
                    <div class="ueb-color-picker-srgb"></div>
                </div>
                <div class="ueb-color-picker-main">
                    <div class="ueb-color-picker-wheel">
                        <ueb-color-handler></ueb-color-handler>
                    </div>
                    <div class="ueb-color-picker-saturation ueb-vertical-slider"
                        style="background-color: #${fullColorHex}">
                        <ueb-ui-slider></ueb-ui-slider>
                    </div>
                    <div class="ueb-color-picker-value ueb-vertical-slider"
                        style="background-color: #${fullColorHex}">
                        <ueb-ui-slider></ueb-ui-slider>
                    </div>
                    <div class="ueb-color-picker-preview">
                        Old
                        <div class="ueb-color-picker-preview-old "
                            style="background: #${this.#initialColor.toRGBAString()}">
                        </div>
                        <div class="ueb-color-picker-preview-new">
                            <div class="ueb-color-picker-preview-1"
                                style="background: #${this.#colorHexReplace(3, "FF")}">
                            </div>
                            <div class="ueb-color-picker-preview-2"
                                style="background: ${`linear-gradient(#${colorRGB}, #${colorRGB}),${Configuration.alphaPattern}`}">
                            </div>
                        </div>
                        New
                    </div>
                </div>
                <div class="ueb-color-picker-advanced-toggle ueb-toggle-control">
                    Advanced
                </div>
                <div class="ueb-color-picker-advanced">
                    <div class="ueb-color-picker-column">
                        ${[0, 1, 2, 3].map(i => this.renderSlider(i))}
                    </div>
                    <div class="ueb-color-picker-column">
                        ${[4, 5, 6].map(i => this.renderSlider(i))}
                        <div class="ueb-color-control">
                            <span class="ueb-color-control-label">Hex Linear</span>
                            <div class="ueb-color-picker-hex-linear ueb-text-input">
                                <ueb-input
                                    .innerText="${colorRGB}"
                                    @focusout="${hexRGBHandler}"
                                    @keydown="${this.#doOnEnter(hexRGBHandler)}">
                                </ueb-input>
                            </div>
                        </div>
                        <div class="ueb-color-control">
                             <span class="ueb-color-control-label">Hex sRGB</span>
                            <div class="ueb-color-picker-hex-srgb ueb-text-input">
                                <ueb-input
                                    .innerText="${colorSRGB}"
                                    @focusout="${hexSRGBHandler}"
                                    @keydown="${this.#doOnEnter(hexSRGBHandler)}">
                                </ueb-input>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="ueb-buttons">
                    <div class="ueb-color-picker-ok ueb-button" @click="${() => this.apply()}">
                        ${Configuration.windowApplyButtonText}
                    </div>
                    <div class="ueb-color-picker-cancel ueb-button" @click="${() => this.cancel()}">
                        ${Configuration.windowCancelButtonText}
                    </div>
                </div>
            </div>
        `
    }

    renderWindowName() {
        return html`${Configuration.colorWindowName}`
    }
}
