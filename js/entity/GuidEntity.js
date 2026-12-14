import IEntity from "./IEntity.js"
import P from "parsernostrum"

export default class GuidEntity extends IEntity {

    static grammar = this.createGrammar()

    static generateGuid() {
        let values = new Uint32Array(4)
        globalThis.crypto.getRandomValues(values)
        let guid = ""
        values.forEach(n => {
            guid += ("0".repeat(8) + n.toString(16).toUpperCase()).slice(-8)
        })
        return guid
    }

    constructor(value = GuidEntity.generateGuid()) {
        super()
        this.value = value
    }

    /** @returns {P<GuidEntity>} */
    static createGrammar() {
        return P.reg(/[0-9A-F]{32}/i).map(v => new this(v)).label("GuidEntity")
    }

    doSerialize() {
        return this.value
    }

    toString() {
        return this.value
    }
}
