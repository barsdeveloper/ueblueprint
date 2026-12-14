import Configuration from "../../Configuration.js"
import MouseWheel from "./MouseWheel.js"

export default class Zoom extends MouseWheel {

    #accumulatedVariation = 0

    #enableZoomIn = false
    get enableZoomIn() {
        return this.#enableZoomIn
    }
    set enableZoomIn(value) {
        if (value == this.#enableZoomIn) {
            return
        }
        this.#enableZoomIn = value
    }

    wheel() {
        this.#accumulatedVariation += -this.variation
        if (Math.abs(this.#accumulatedVariation) < Configuration.mouseWheelZoomThreshold) {
            return
        }
        let zoomLevel = this.blueprint.getZoom()
        if (!this.enableZoomIn && zoomLevel == 0 && this.#accumulatedVariation > 0) {
            this.#accumulatedVariation = 0
            return
        }
        zoomLevel += Math.sign(this.#accumulatedVariation)
        this.blueprint.setZoom(zoomLevel, this.location)
        this.#accumulatedVariation = 0
    }
}
