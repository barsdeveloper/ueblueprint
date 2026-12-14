import IElement from "./IElement.js"

/**
 * @template {IEntity} EntityT
 * @template {ITemplate} TemplateT
 * @extends {IElement<EntityT, TemplateT>}
 */
export default class IFromToPositionedElement extends IElement {

    static properties = {
        ...super.properties,
        originX: IElement.prop(Number),
        originY: IElement.prop(Number),
        targetX: IElement.prop(Number),
        targetY: IElement.prop(Number),
    }

    constructor() {
        super()
        this.originX = 0
        this.originY = 0
        this.targetX = 0
        this.targetY = 0
    }

    /** @param {Coordinates} param0 */
    setBothLocations([x, y]) {
        this.originX = x
        this.originY = y
        this.targetX = x
        this.targetY = y
    }

    /**
     * @param {Number} x
     * @param {Number} y
     */
    addOriginLocation(x, y) {
        this.originX += x
        this.originY += y
    }

    /**
     * @param {Number} x
     * @param {Number} y
     */
    addTargetLocation(x, y) {
        this.targetX += x
        this.targetY += y
    }
}
