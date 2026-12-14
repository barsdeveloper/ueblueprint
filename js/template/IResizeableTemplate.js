import MouseClickDrag from "../input/mouse/MouseClickDrag.js"
import NodeTemplate from "./node/NodeTemplate.js"

export default class IResizeableTemplate extends NodeTemplate {

    /** @type {[String, Number, Number][]} */
    static #handleSpecs = [
        ["top", 0, -1],
        ["right", 1, 0],
        ["bottom", 0, 1],
        ["left", -1, 0],
        ["top-right", 1, -1],
        ["bottom-right", 1, 1],
        ["bottom-left", -1, 1],
        ["top-left", -1, -1],
    ]

    #handlers = IResizeableTemplate.#handleSpecs.map(([name, dx, dy]) => {
        const el = document.createElement("div")
        el.classList.add(`ueb-resizeable-${name}`)
        return { el, dx, dy }
    })

    /** @param {NodeElement} element */
    initialize(element) {
        super.initialize(element)
        this.element.classList.add("ueb-resizeable")
    }

    /** @param {PropertyValues} changedProperties */
    update(changedProperties) {
        super.update(changedProperties)
        if (this.element.sizeX >= 0 && changedProperties.has("sizeX")) {
            this.element.style.width = `${this.element.sizeX}px`
        }
        if (this.element.sizeY >= 0 && changedProperties.has("sizeY")) {
            this.element.style.height = `${this.element.sizeY}px`
        }
    }

    /** @param {PropertyValues} changedProperties */
    firstUpdated(changedProperties) {
        super.firstUpdated(changedProperties)
        this.element.append(...this.#handlers.map(h => h.el))
    }

    createInputObjects() {
        return [
            ...super.createInputObjects(),
            ...this.#handlers.map(({ el, dx, dy }) => new MouseClickDrag(el, this.blueprint, {
                onDrag: location => {
                    if (dx) {
                        const delta = location[0] - (dx < 0 ? this.element.leftBoundary() : this.element.rightBoundary())
                        if (this.setSizeX(this.element.sizeX + dx * delta) && dx < 0) {
                            this.element.addLocation(delta, 0, false)
                        }
                    }
                    if (dy) {
                        const delta = location[1] - (dy < 0 ? this.element.topBoundary() : this.element.bottomBoundary())
                        if (this.setSizeY(this.element.sizeY + dy * delta) && dy < 0) {
                            this.element.addLocation(0, delta, false)
                        }
                    }
                },
                onEndDrag: () => this.endResize(),
            })),
        ]
    }

    /** @param {Number} value */
    setSizeX(value) {
        this.element.setNodeWidth(value)
        return true
    }

    /** @param {Number} value */
    setSizeY(value) {
        this.element.setNodeHeight(value)
        return true
    }

    endResize() {
    }
}
