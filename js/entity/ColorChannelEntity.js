import P from "parsernostrum"
import IEntity from "./IEntity.js"

export default class ColorChannelEntity extends IEntity {

    static grammar = this.createGrammar()

    constructor(value = 0) {
        super()
        this.value = value
    }

    /** @returns {P<ColorChannelEntity>} */
    static createGrammar() {
        return P.number.map(v => new this(v))
    }

    doSerialize() {
        return this.value.toFixed(6)
    }

    valueOf() {
        return this.value
    }

    toString() {
        return this.value.toString()
    }
}
