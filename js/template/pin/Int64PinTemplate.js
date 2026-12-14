import INumericPinTemplate from "./INumericPinTemplate.js"

/** @extends INumericPinTemplate<Integer64Entity> */
export default class Int64PinTemplate extends INumericPinTemplate {

    /**
     * @param {Number[]} values
     * @param {String[]} rawValues
     */
    setDefaultValue(values = [], rawValues) {
        const value = this.element.getDefaultValue(true)
        try {
            value.value = BigInt(rawValues?.[0]?.trim() ?? Math.trunc(values[0]))
        } catch {
            value.value = BigInt(Math.trunc(values[0]))
        }
        this.element.setDefaultValue(value)
        this.element.requestUpdate()
    }
}
