import INumericPinTemplate from "./INumericPinTemplate.js"

/** @extends INumericPinTemplate<VectorEntity> */
export default class VectorPinTemplate extends INumericPinTemplate {
    static fields = [["X", "X"], ["Y", "Y"], ["Z", "Z"]]
}
