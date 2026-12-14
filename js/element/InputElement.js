import InputTemplate from "../template/pin/InputTemplate.js"
import IElement from "./IElement.js"

/** @extends {IElement<Object, InputTemplate>} */
export default class InputElement extends IElement {

    static properties = {
        ...super.properties,
        singleLine: IElement.prop(Boolean, "data-single-line"),
        selectOnFocus: IElement.prop(Boolean, "data-select-focus"),
        blurOnEnter: IElement.prop(Boolean, "data-blur-enter"),
    }

    constructor() {
        super()
        this.singleLine = false
        this.selectOnFocus = true
        this.blurOnEnter = true
        super.initialize({}, new InputTemplate())
    }

    static newObject() {
        return new InputElement()
    }

    initialize() {
        // Initialized in the constructor, this method does nothing
    }
}
