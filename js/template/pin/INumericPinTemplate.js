import { html } from "lit"
import NumberEntity from "../../entity/NumberEntity.js"
import IInputPinTemplate from "./IInputPinTemplate.js"

/**
 * @template {IEntity} T
 * @extends IInputPinTemplate<T>
 */
export default class INumericPinTemplate extends IInputPinTemplate {

    static singleLineInput = true
    /** @type {[String, String][]?} */
    static fields = null

    /**
     * @this {INumericPinTemplate<NumberEntity>}
     * @param {String[]} values
     */
    setInputs(values = [], updateDefaultValue = false) {
        if (!values?.length) {
            values = [this.getInput()]
        }
        super.setInputs(values, false)
        if (updateDefaultValue) {
            this.setDefaultValue(values.map(v => parseFloat(v) || 0), values)
        }
    }

    /**
     * @this {INumericPinTemplate<any>}
     * @param {Number[]} values
     * @param {String[]} rawValues
     */
    setDefaultValue(values = [], rawValues) {
        const value = this.element.getDefaultValue(true)
        const fields = /** @type {typeof INumericPinTemplate} */(this.constructor).fields
        if (fields) {
            fields.forEach(([_label, prop], i) => value[prop].value = values[i])
        } else {
            value.value = values[0]
        }
        this.element.setDefaultValue(value)
        this.element.requestUpdate()
    }

    formatValue() {
        return this.element.getDefaultValue()?.toString() ?? "0"
    }

    renderInput() {
        const fields = /** @type {typeof INumericPinTemplate} */(this.constructor).fields
        if (fields) {
            const value = this.element.getDefaultValue()
            return html`
                <div class="ueb-pin-input-wrapper">
                    ${fields.map(([label, prop]) => html`
                        <span class="ueb-pin-input-label">${label}</span>
                        <div class="ueb-pin-input">
                            <ueb-input .singleLine="${true}"
                                .innerText="${NumberEntity.printNumber(value?.[prop].valueOf() ?? 0)}">
                            </ueb-input>
                        </div>
                    `)}
                </div>
            `
        }
        return html`
            <div class="ueb-pin-input-wrapper ueb-pin-input">
                <ueb-input .singleLine="${true}" .innerText="${this.formatValue()}"></ueb-input>
            </div>
        `
    }
}
