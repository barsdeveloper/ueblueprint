import P from "parsernostrum"
import Grammar from "../serialization/Grammar.js"
import BooleanEntity from "./BooleanEntity.js"
import IEntity from "./IEntity.js"
import StringEntity from "./StringEntity.js"
import SymbolEntity from "./SymbolEntity.js"

export default class KeyBindingEntity extends IEntity {

    static attributes = {
        ...super.attributes,
        ActionName: StringEntity,
        bShift: BooleanEntity,
        bCtrl: BooleanEntity,
        bAlt: BooleanEntity,
        bCmd: BooleanEntity,
        Key: SymbolEntity,
    }
    static grammar = this.createGrammar()


    /** @returs {P<KeyBindingEntity>} */
    static createGrammar() {
        return P.alt(
            SymbolEntity.grammar.map(identifier => new this({ Key: identifier })),
            Grammar.createEntityGrammar(this),
        )
    }
}
