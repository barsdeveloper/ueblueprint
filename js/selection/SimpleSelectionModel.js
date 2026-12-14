/**
 * @typedef {typeof import("../Blueprint.js").default.nodeBoundariesSupplier} BoundariesFunction
 * @typedef {typeof import("../Blueprint.js").default.nodeSelectToggleFunction} SelectionFunction
 */
export default class SimpleSelectionModel {

    /**
     * @param {Coordinates} initialPosition
     * @param {NodeElement[]} rectangles
     * @param {BoundariesFunction} boundariesFunc
     * @param {SelectionFunction} selectToggleFunction
     */
    constructor(initialPosition, rectangles, boundariesFunc, selectToggleFunction) {
        this.initialPosition = initialPosition
        this.finalPosition = initialPosition
        this.boundariesFunc = boundariesFunc
        this.selectToggleFunction = selectToggleFunction
        this.rectangles = rectangles
    }

    selectTo(finalPosition) {
        const [primaryInf, primarySup] = [
            Math.min(finalPosition[0], this.initialPosition[0]),
            Math.max(finalPosition[0], this.initialPosition[0]),
        ]
        const [secondaryInf, secondarySup] = [
            Math.min(finalPosition[1], this.initialPosition[1]),
            Math.max(finalPosition[1], this.initialPosition[1]),
        ]
        this.finalPosition = finalPosition
        this.rectangles.forEach(rect => {
            const b = this.boundariesFunc(rect)
            this.selectToggleFunction(
                rect,
                Math.max(b.primaryInf, primaryInf) < Math.min(b.primarySup, primarySup)
                    && Math.max(b.secondaryInf, secondaryInf) < Math.min(b.secondarySup, secondarySup)
            )
        })
    }
}
