import { html, nothing } from "lit"
import Configuration from "../Configuration.js"
import SVGIcon from "../SVGIcon.js"
import Utility from "../Utility.js"
import LinearColorEntity from "../entity/LinearColorEntity.js"
import LinkTemplate from "../template/LinkTemplate.js"
import IElement from "./IElement.js"
import IFromToPositionedElement from "./IFromToPositionedElement.js"

/** @extends {IFromToPositionedElement<Object, LinkTemplate>} */
export default class LinkElement extends IFromToPositionedElement {

    static properties = {
        ...super.properties,
        dragging: IElement.prop(Boolean, "data-dragging"),
        originNode: IElement.prop(String, "data-origin-node"),
        originPin: IElement.prop(String, "data-origin-pin"),
        targetNode: IElement.prop(String, "data-target-node"),
        targetPin: IElement.prop(String, "data-target-pin"),
        originatesFromInput: IElement.prop(Boolean, "data-from-input"),
        color: { type: LinearColorEntity },
        svgPathD: IElement.prop(String),
        linkMessageIcon: IElement.prop(String),
        linkMessageText: IElement.prop(String),
    }

    /** @type {PinElement} */
    #origin
    get origin() {
        return this.#origin
    }
    set origin(pin) {
        this.#setPin(pin, false)
    }

    /** @type {PinElement} */
    #target
    get target() {
        return this.#target
    }
    set target(pin) {
        this.#setPin(pin, true)
    }

    /** @param {UEBNodeUpdateEvent} e */
    #nodeUpdateHandler = e => {
        if (this.#origin.nodeElement === e.target) {
            if (this.originNode != this.#origin.nodeElement.nodeTitle) {
                this.originNode = this.#origin.nodeElement.nodeTitle
            }
            this.setOriginLocation()
        } else if (this.#target.nodeElement === e.target) {
            if (this.targetNode != this.#target.nodeElement.nodeTitle) {
                this.targetNode = this.#target.nodeElement.nodeTitle
            }
            this.setTargetLocation()
        } else {
            throw new Error("Unexpected node update")
        }
    }
    /** @param {UEBNodeUpdateEvent} e */
    #pinUpdateHandler = e => {
        const colorReferencePin = this.getOutputPin(true)
        if (!this.color?.equals(colorReferencePin.color)) {
            this.color = colorReferencePin.color
        }
    }
    #nodeDeleteHandler = () => this.remove()
    /** @param {UEBDragEvent} e */
    #nodeDragOriginHandler = e => this.addOriginLocation(...e.detail.value)
    /** @param {UEBDragEvent} e */
    #nodeDragTargetHandler = e => this.addTargetLocation(...e.detail.value)

    /** @type {TemplateResult | nothing} */
    linkMessageIcon = nothing
    /** @type {TemplateResult | nothing} */
    linkMessageText = nothing

    /** @type {SVGPathElement} */
    pathElement

    constructor() {
        super()
        this.dragging = false
        this.originNode = ""
        this.originPin = ""
        this.targetNode = ""
        this.targetPin = ""
        this.originatesFromInput = false
        this.color = new LinearColorEntity()
        this.startPercentage = 0
        this.svgPathD = ""
        this.startPixels = 0
    }

    /**
     * @param {PinElement} origin
     * @param {PinElement?} target
     */
    static newObject(origin, target) {
        const result = new LinkElement()
        result.initialize(origin, target)
        return result
    }

    /**
     * @param {PinElement} origin
     * @param {PinElement?} target
     */
    // @ts-expect-error
    initialize(origin, target) {
        super.initialize({}, new LinkTemplate())
        if (origin) {
            this.origin = origin
            if (!target) {
                this.targetX = this.originX
                this.targetY = this.originY
            }
        }
        if (target) {
            this.target = target
            if (!origin) {
                this.originX = this.targetX
                this.originY = this.targetY
            }
        }
    }

    /**
     * @param {PinElement} pin
     * @param {Boolean} isTargetPin
     */
    #setPin(pin, isTargetPin) {
        const getCurrentPin = () => isTargetPin ? this.target : this.origin
        if (getCurrentPin() == pin) {
            return
        }
        if (getCurrentPin()) {
            const nodeElement = getCurrentPin().getNodeElement()
            nodeElement.removeEventListener(Configuration.nodeUpdateEventName, this.#nodeUpdateHandler)
            nodeElement.removeEventListener(Configuration.removeEventName, this.#nodeDeleteHandler)
            nodeElement.removeEventListener(
                Configuration.nodeDragEventName,
                isTargetPin ? this.#nodeDragTargetHandler : this.#nodeDragOriginHandler
            )
            getCurrentPin().removeEventListener(Configuration.pinUpdateEventName, this.#pinUpdateHandler)
            this.#unlinkPins()
        }
        if (isTargetPin) {
            this.#target = pin
            this.targetNode = pin?.nodeElement.nodeTitle
            this.targetPin = pin?.pinId.toString()
        } else {
            this.#origin = pin
            this.originNode = pin?.nodeElement.nodeTitle
            this.originPin = pin?.pinId.toString()
        }
        if (getCurrentPin()) {
            const nodeElement = getCurrentPin().getNodeElement()
            nodeElement.addEventListener(Configuration.nodeUpdateEventName, this.#nodeUpdateHandler)
            nodeElement.addEventListener(Configuration.removeEventName, this.#nodeDeleteHandler)
            nodeElement.addEventListener(
                Configuration.nodeDragEventName,
                isTargetPin ? this.#nodeDragTargetHandler : this.#nodeDragOriginHandler
            )
            getCurrentPin().addEventListener(Configuration.pinUpdateEventName, this.#pinUpdateHandler)
            isTargetPin
                ? this.setTargetLocation()
                : (this.setOriginLocation(), this.originatesFromInput = this.origin.isInputVisually())
            this.#linkPins()
        }
        this.color = this.getOutputPin(true)?.color
    }

    #linkPins() {
        if (this.origin && this.target) {
            this.origin.linkTo(this.target)
            this.target.linkTo(this.origin)
        }
    }

    #unlinkPins() {
        if (this.origin && this.target) {
            this.origin.unlinkFrom(this.target, false)
            this.target.unlinkFrom(this.origin, false)
        }
    }

    cleanup() {
        super.cleanup()
        this.#unlinkPins()
        this.origin = null
        this.target = null
    }

    #setPinLocation(isTarget, location = null, canPostpone = true) {
        if (location == null) {
            const pin = isTarget ? this.target : this.origin
            if (!pin) {
                return
            }
            if (canPostpone && (!this.hasUpdated || !pin.hasUpdated)) {
                Promise.all([this.updateComplete, pin.updateComplete])
                    .then(() => this.#setPinLocation(isTarget, null, false))
                return
            }
            location = pin.template.getLinkLocation()
        }
        if (isTarget) {
            [this.targetX, this.targetY] = location
        } else {
            [this.originX, this.originY] = location
        }
    }

    /** @param {Coordinates} location */
    setOriginLocation(location = null, canPostpone = true) {
        this.#setPinLocation(false, location, canPostpone)
    }

    /** @param {Coordinates} location */
    setTargetLocation(location = null, canPostpone = true) {
        this.#setPinLocation(true, location, canPostpone)
    }

    getInputPin(getSomething = false) {
        if (this.origin?.isInput()) {
            return this.origin
        }
        if (this.target?.isInput()) {
            return this.target
        }
        if (getSomething) {
            return this.origin ?? this.target
        }
    }

    /** @param {PinElement} pin */
    setInputPin(pin) {
        if (this.origin?.isInput()) {
            this.origin = pin
        } else {
            this.target = pin
        }
    }

    getOutputPin(getSomething = false) {
        if (this.origin?.isOutput()) {
            return this.origin
        }
        if (this.target?.isOutput()) {
            return this.target
        }
        if (getSomething) {
            return this.origin ?? this.target
        }
    }

    /** @param {PinElement} pin */
    setOutputPin(pin) {
        if (this.target?.isOutput()) {
            this.target = pin
        } else {
            this.origin = pin
        }
    }

    /** @param {NodeElement} node */
    getOtherPin(node) {
        if (this.origin?.nodeElement === node) {
            return this.target
        }
        if (this.target?.nodeElement === node) {
            return this.origin
        }
    }

    startDragging() {
        this.dragging = true
    }

    finishDragging() {
        this.dragging = false
    }

    #setMessage(icon = nothing, text = nothing) {
        this.linkMessageIcon = icon
        this.linkMessageText = text
    }

    removeMessage() {
        this.#setMessage()
    }

    setMessageConvertType() {
        this.#setMessage(SVGIcon.convert, html`Convert ${this.origin.pinType} to ${this.target.pinType}.`)
    }

    setMessageCorrect() {
        this.#setMessage(SVGIcon.correct)
    }

    setMessageReplace() {
        this.#setMessage(SVGIcon.correct)
    }

    setMessageDirectionsIncompatible() {
        this.#setMessage(SVGIcon.reject, html`Directions are not compatible.`)
    }

    setMessagePlaceNode() {
        this.#setMessage(nothing, html`Place a new node.`)
    }

    setMessageReplaceLink() {
        this.#setMessage(SVGIcon.correct, html`Replace existing input connections.`)
    }

    setMessageReplaceOutputLink() {
        this.#setMessage(SVGIcon.correct, html`Replace existing output connections.`)
    }

    setMessageSameNode() {
        this.#setMessage(SVGIcon.reject, html`Both are on the same node.`)
    }

    /**
     * @param {PinElement} a
     * @param {PinElement} b
     */
    setMessageTypesIncompatible(a, b) {
        this.#setMessage(
            SVGIcon.reject,
            html`${Utility.capitalFirstLetter(a.pinType)} is not compatible with ${Utility.capitalFirstLetter(b.pinType)}.`
        )
    }
}
