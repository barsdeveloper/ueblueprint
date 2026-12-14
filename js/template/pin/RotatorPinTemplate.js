import INumericPinTemplate from "./INumericPinTemplate.js"

/** @extends INumericPinTemplate<RotatorEntity> */
export default class RotatorPinTemplate extends INumericPinTemplate {
    static fields = [["X", "R"], ["Y", "P"], ["Z", "Y"]]
}
