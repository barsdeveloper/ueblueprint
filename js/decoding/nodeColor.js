import Configuration from "../Configuration.js"
import LinearColorEntity from "../entity/LinearColorEntity.js"

const p = Configuration.paths
const c = Configuration.nodeColors

const typeColors = {
    [p.materialExpressionConstant2Vector]: c.yellow,
    [p.materialExpressionConstant3Vector]: c.yellow,
    [p.materialExpressionConstant4Vector]: c.yellow,
    [p.materialExpressionFunctionInput]: c.red,
    [p.materialExpressionTextureCoordinate]: c.red,
    [p.materialExpressionWorldPosition]: c.red,
    [p.pcgEditorGraphNodeInput]: c.red,
    [p.pcgEditorGraphNodeOutput]: c.red,
    [p.makeStruct]: c.darkBlue,
    [p.materialExpressionMaterialFunctionCall]: c.blue,
    [p.materialExpressionTextureSample]: c.darkTurquoise,
}

const niagaraUsageColors = {
    Attribute: c.intenseGreen,
    Parameter: c.red,
    RapidIterationParameter: c.black,
    SystemConstant: c.gray,
    TranslatorConstant: c.gray,
}

const classColors = {
    [p.niagaraNodeFunctionCall]: c.darkerBlue,
    [p.dynamicCast]: c.turquoise,
    [p.inputDebugKey]: c.red,
    [p.inputKey]: c.red,
    [p.createDelegate]: c.green,
    [p.enumLiteral]: c.green,
    [p.makeArray]: c.green,
    [p.makeMap]: c.green,
    [p.materialGraphNode]: c.green,
    [p.select]: c.green,
    [p.executionSequence]: c.gray,
    [p.ifThenElse]: c.gray,
    [p.macro]: c.gray,
    [p.multiGate]: c.gray,
    [p.functionEntry]: c.violet,
    [p.functionResult]: c.violet,
    [p.timeline]: c.yellow,
}

/** @param {ObjectEntity} entity */
export default function nodeColor(entity) {
    const type = entity.getType()
    if (type === p.niagaraNodeInput) {
        return niagaraUsageColors[entity["Usage"]?.toString()] ?? c.red
    }
    const direct = typeColors[type] ?? classColors[entity.getClass()]
    if (direct) {
        return direct
    }
    if (entity.switchTarget()) {
        return c.lime
    }
    if (entity.isEvent()) {
        return c.red
    }
    if (entity.isComment()) {
        return (entity.CommentColor ?? LinearColorEntity.getWhite()).toDimmedColor().toCSSRGBValues()
    }
    const pcgSubobject = entity.getPcgSubobject()
    if (pcgSubobject?.NodeTitleColor) {
        return pcgSubobject.NodeTitleColor.toDimmedColor(0.1).toCSSRGBValues()
    }
    if (pcgSubobject && ["Branch", "Select"].includes(entity.PCGNode?.getName(true))) {
        return c.intenseGreen
    }
    if (entity.bIsPureFunc?.valueOf() || entity.bDefaultsToPureFunc?.valueOf()) {
        return c.green
    }
    return entity["Input"]?.["Name"] ? c.gray : c.blue
}
