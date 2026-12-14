import INumericPinTemplate from "./INumericPinTemplate.js"

/** @extends INumericPinTemplate<Vector4DEntity> */
export default class Vector4DPinTemplate extends INumericPinTemplate {
    static fields = [["X", "X"], ["Y", "Y"], ["Z", "Z"], ["W", "W"]]
}
