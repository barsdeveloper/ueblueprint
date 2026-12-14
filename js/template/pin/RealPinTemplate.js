import NumberEntity from "../../entity/NumberEntity.js"
import INumericPinTemplate from "./INumericPinTemplate.js"

/**
 * @template {NumberEntity} T
 * @extends INumericPinTemplate<T>
 */
export default class RealPinTemplate extends INumericPinTemplate {

    formatValue() {
        return NumberEntity.printNumber(this.element.getDefaultValue()?.valueOf() ?? 0)
    }
}
