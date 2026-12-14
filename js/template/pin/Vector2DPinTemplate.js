import INumericPinTemplate from "./INumericPinTemplate.js"

/** @extends INumericPinTemplate<Vector2DEntity> */
export default class Vector2DPinTemplate extends INumericPinTemplate {
    static fields = [["X", "X"], ["Y", "Y"]]
}
