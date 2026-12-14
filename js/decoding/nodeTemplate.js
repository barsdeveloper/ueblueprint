import Configuration from "../Configuration.js"
import CommentNodeTemplate from "../template/node/CommentNodeTemplate.js"
import EventNodeTemplate from "../template/node/EventNodeTemplate.js"
import KnotNodeTemplate from "../template/node/KnotNodeTemplate.js"
import MetasoundNodeTemplate from "../template/node/MetasoundNodeTemplate.js"
import MetasoundOperationTemplate from "../template/node/MetasoundOperationTemplate.js"
import NodeTemplate from "../template/node/NodeTemplate.js"
import VariableAccessNodeTemplate from "../template/node/VariableAccessNodeTemplate.js"
import VariableConversionNodeTemplate from "../template/node/VariableConversionNodeTemplate.js"
import VariableOperationNodeTemplate from "../template/node/VariableOperationNodeTemplate.js"

const niagaraOperationNodes = [
    "Boolean::LogicEq",
    "Boolean::LogicNEq",
    "Integer::EnumNEq",
    "Integer::EnumEq",
    ...[
        "Abs",
        "Add",
        "ArcCosine(Degrees)",
        "ArcCosine(Radians)",
        "ArcSine(Degrees)",
        "ArcSine(Radians)",
        "ArcTangent(Degrees)",
        "ArcTangent(Radians)",
        "Ceil",
        "CmpEQ",
        "CmpGE",
        "CmpGT",
        "CmpLE",
        "CmpLT",
        "CmpNEQ",
        "Cosine(Degrees)",
        "Cosine(Radians)",
        "DegreesToRadians",
        "Div",
        "Dot",
        "Exp",
        "Exp2",
        "Floor",
        "FMod",
        "Frac",
        "Length",
        "Lerp",
        "Log",
        "Log2",
        "Madd",
        "Max",
        "Min",
        "Mul",
        "Negate",
        "Normalize",
        "OneMinus",
        "PI",
        "RadiansToDegrees",
        "Rcp",
        "RcpFast",
        "Round",
        "RSqrt",
        "Sign",
        "Sine(Degrees)",
        "Sine(Radians)",
        "Sqrt",
        "Step",
        "Subtract",
        "Tangent(Degrees)",
        "Tangent(Radians)",
        "Trunc",
        "TWO_PI",
    ].map(v => "Numeric::" + v),
    "Vector3::Cross",
]

const p = Configuration.paths
const callClasses = new Set([p.callFunction, p.commutativeAssociativeBinaryOperator, p.callArrayFunction])
const kismetLibraries = new Set([p.kismetArrayLibrary, p.kismetMathLibrary, p.kismetStringLibrary, p.typedElementHandleLibrary])
const operationPrefixes = ["Add_", "And_", "Boolean", "Cross_", "Dot_", "Not_", "Or_", "Percent_", "Xor_"]
const operationMembers = new Set([
    "Abs", "Array_Add", "Array_AddUnique", "Array_Identical", "BMax", "BMin",
    "CrossProduct2D", "DotProduct2D", "Equal", "Exp", "FMax", "FMin", "GetPI",
    "Max", "MaxInt64", "Min", "MinInt64", "Sqrt", "Square",
    "Vector4_CrossProduct3", "Vector4_DotProduct", "Vector4_DotProduct3",
    "Acos", "Asin", "Cos", "DegAcos", "DegCos", "DegSin", "DegTan", "Sin", "Tan",
])
const classTemplates = {
    [p.comment]: CommentNodeTemplate,
    [p.materialGraphNodeComment]: CommentNodeTemplate,
    [p.createDelegate]: NodeTemplate,
    [p.promotableOperator]: VariableOperationNodeTemplate,
    [p.knot]: KnotNodeTemplate,
    [p.literal]: VariableAccessNodeTemplate,
    [p.self]: VariableAccessNodeTemplate,
    [p.variableGet]: VariableAccessNodeTemplate,
    [p.variableSet]: VariableAccessNodeTemplate,
}

/**
 * @param {ObjectEntity} nodeEntity
 * @return {new () => NodeTemplate}
 */
export default function nodeTemplateClass(nodeEntity) {
    const className = nodeEntity.getClass()
    if (callClasses.has(className)) {
        const memberParent = nodeEntity.FunctionReference?.MemberParent?.path ?? ""
        const memberName = nodeEntity.FunctionReference?.MemberName?.toString()
        if (memberName && kismetLibraries.has(memberParent)) {
            if (memberName.startsWith("Conv_")) {
                return VariableConversionNodeTemplate
            }
            if (operationPrefixes.some(prefix => memberName.startsWith(prefix)) || operationMembers.has(memberName)) {
                return VariableOperationNodeTemplate
            }
        }
        if (memberParent === p.blueprintSetLibrary || memberParent === p.blueprintMapLibrary) {
            return VariableOperationNodeTemplate
        }
    }
    if (className === p.metasoundEditorGraphExternalNode) {
        return nodeEntity["ClassName"]?.["Name"] == "Add" ? MetasoundOperationTemplate : MetasoundNodeTemplate
    }
    if (className === p.niagaraNodeOp && niagaraOperationNodes.includes(nodeEntity.OpName?.toString())) {
        return VariableOperationNodeTemplate
    }
    return classTemplates[className] ?? (nodeEntity.isEvent() ? EventNodeTemplate : NodeTemplate)
}
