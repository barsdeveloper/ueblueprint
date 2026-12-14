import Configuration from "../Configuration.js"
import SVGIcon from "../SVGIcon.js"
import nodeTitle from "./nodeTitle.js"

const p = Configuration.paths

const typeIcons = {
    [p.addDelegate]: SVGIcon.node,
    [p.asyncAction]: SVGIcon.node,
    [p.callDelegate]: SVGIcon.node,
    [p.clearDelegate]: SVGIcon.node,
    [p.createDelegate]: SVGIcon.node,
    [p.functionEntry]: SVGIcon.node,
    [p.functionResult]: SVGIcon.node,
    [p.removeDelegate]: SVGIcon.node,
    [p.customEvent]: SVGIcon.event,
    [p.doN]: SVGIcon.doN,
    [p.doOnce]: SVGIcon.doOnce,
    [p.dynamicCast]: SVGIcon.cast,
    [p.enumLiteral]: SVGIcon.enum,
    [p.event]: SVGIcon.event,
    [p.executionSequence]: SVGIcon.sequence,
    [p.multiGate]: SVGIcon.sequence,
    [p.flipflop]: SVGIcon.flipflop,
    [p.forEachElementInEnum]: SVGIcon.loop,
    [p.forLoop]: SVGIcon.loop,
    [p.forLoopWithBreak]: SVGIcon.loop,
    [p.whileLoop]: SVGIcon.loop,
    [p.forEachLoop]: SVGIcon.forEachLoop,
    [p.forEachLoopWithBreak]: SVGIcon.forEachLoop,
    [p.ifThenElse]: SVGIcon.branchNode,
    [p.isValid]: SVGIcon.questionMark,
    [p.makeArray]: SVGIcon.makeArray,
    [p.makeMap]: SVGIcon.makeMap,
    [p.makeSet]: SVGIcon.makeSet,
    [p.makeStruct]: SVGIcon.makeStruct,
    [p.metasoundEditorGraphExternalNode]: SVGIcon.metasoundFunction,
    [p.select]: SVGIcon.select,
    [p.spawnActorFromClass]: SVGIcon.spawnActor,
    [p.timeline]: SVGIcon.timer,
}

/** @param {ObjectEntity} entity */
export default function nodeIcon(entity) {
    if (entity.isMaterial() || entity.isPcg() || entity.isSoundCue() || entity.isNiagara()) {
        return null
    }
    const hidValue = entity.getHIDAttribute()?.toString()
    return typeIcons[entity.getType()]
        ?? (entity.switchTarget() ? SVGIcon.switch : null)
        ?? (nodeTitle(entity).startsWith("Break") ? SVGIcon.breakStruct : null)
        ?? (entity.getClass() === p.macro ? SVGIcon.macro : null)
        ?? (hidValue
            ? hidValue.includes("Mouse")
                ? SVGIcon.mouse
                : hidValue.includes("Gamepad_Special")
                    ? SVGIcon.keyboard // It is called Touchpad in UE
                    : hidValue.includes("Gamepad") || hidValue.includes("Steam")
                        ? SVGIcon.gamepad
                        : hidValue.includes("Touch")
                            ? SVGIcon.touchpad
                            : SVGIcon.keyboard
            : null)
        ?? (entity.getDelegatePin() ? SVGIcon.event : null)
        ?? (entity.ObjectRef?.type === p.ambientSound ? SVGIcon.sound : null)
        ?? SVGIcon.functionSymbol
}
