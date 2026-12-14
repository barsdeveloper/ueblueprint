import { css } from "lit"

const sBP = n => `/Script/BlueprintGraph.K2Node_${n}`
const sEng = n => `/Script/Engine.${n}`
const sMat = n => `/Script/Engine.MaterialExpression${n}`
const sCore = n => `/Script/CoreUObject.${n}`
const sMacro = n => `/Engine/EditorBlueprintResources/StandardMacros.StandardMacros:${n}`
const sNiag = n => `/Script/Niagara.${n}`
const sNiagEd = n => `/Script/NiagaraEditor.${n}`
const sPCG = n => `/Script/PCG.${n}`
const sPCGEd = n => `/Script/PCGEditor.${n}`
const sUEd = n => `/Script/UnrealEd.${n}`
const digitWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"]
const sameKeys = [
    "Backspace", "Tab", "Enter", "Pause", "CapsLock", "Escape", "Space", "PageUp", "PageDown",
    "End", "Home", "ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "PrintScreen", "Insert",
    "Delete", "NumLock", "ScrollLock",
    ...Array.from({ length: 12 }, (_, i) => `F${i + 1}`),
]

export default class Configuration {
    static VERSION = "3.1.0"
    static nodeColors = {
        black: css`20, 20, 20`,
        blue: css`84, 122, 156`,
        darkBlue: css`32, 80, 128`,
        darkerBlue: css`18, 18, 130`,
        darkTurquoise: css`19, 100, 137`,
        gray: css`150,150,150`,
        green: css`95, 129, 90`,
        intenseGreen: css`42, 140, 42`,
        lime: css`150, 160, 30`,
        red: css`151, 33, 32`,
        turquoise: css`46, 104, 106`,
        violet: css`126, 28, 150`,
        yellow: css`148, 116, 24`,
    }
    static alphaPattern = "repeating-conic-gradient(#7c8184 0% 25%, #c2c3c4 0% 50%) 50% / 10px 10px"
    static colorDragEventName = "ueb-color-drag"
    static colorPickEventName = "ueb-color-pick"
    static colorWindowEventName = "ueb-color-window"
    static colorWindowName = "Color Picker"
    static defaultCommentHeight = 96
    static defaultCommentWidth = 400
    static distanceThreshold = 20 // px
    static dragEventName = "ueb-drag"
    static dragGeneralEventName = "ueb-drag-general"
    static edgeScrollThreshold = 50
    static editTextEventName = {
        begin: "ueb-edit-text-begin",
        end: "ueb-edit-text-end",
    }
    static expandGridSize = 400
    static focusEventName = {
        begin: "blueprint-focus",
        end: "blueprint-unfocus",
    }
    static fontSize = css`13px`
    static gridExpandThreshold = 0.25 // remaining size factor threshold to cause an expansion event
    static gridLineWidth = 1 // px
    static gridSet = 8
    static gridShrinkThreshold = 4 // exceding size factor threshold to cause a shrink event
    static gridSize = 16 // px
    static hexColorRegex = /^\s*#(?<r>[0-9a-fA-F]{2})(?<g>[0-9a-fA-F]{2})(?<b>[0-9a-fA-F]{2})([0-9a-fA-F]{2})?|#(?<rs>[0-9a-fA-F])(?<gs>[0-9a-fA-F])(?<bs>[0-9a-fA-F])\s*$/
    static indentation = "   "
    static keysSeparator = /[\.\(\)]/
    static knotOffset = [-Configuration.gridSize, -0.5 * Configuration.gridSize]
    static lineTracePattern = /LineTrace(Single|Multi)(\w*)/
    static linkCurveHeight = 15 // px
    static linkCurveWidth = 80 // px
    static linkMinWidth = 100 // px
    static nameRegexSpaceReplacement = new RegExp(
        // Leading K2_ or K2Node_ is removed
        "^K2(?:[Nn]ode)?_"
        // End of a word (lower case followed by either upper case or number): "AlphaBravo" => "Alpha Bravo"
        + "|(?<=[a-z])(?=[A-Z0-9])"
        // End of upper case word (upper case followed by either word or number)
        + "|(?<=[A-Z])"
        + /* Except "UVs" */ "(?<!U(?=Vs(?![a-z])))"
        + /* Except V2, V3 */ "(?<!V(?=[23](?![0-9])))"
        + /* Except T2d */ "(?<!T(?=2d(?![a-z])))"
        + /* Except BT */ "(?<!BT)"
        + "(?=[A-Z][a-z]|[0-9])"
        // Number followed by a letter
        + "|(?<=[0-9])"
        + /* Except 2D, 3D */ "(?<![23](?=[dD](?![a-z])))"
        + "(?=[a-zA-Z])"
        // "Alpha__Bravo" => "Alpha Bravo"
        + "|\\s*_+\\s*"
        + "|\\s{2,}",
        "g"
    )
    /**
     * @param {Number} start
     * @param {Number} c1
     * @param {Number} c2
     */
    static linkRightSVGPath = (start, c1, c2, arc = false) => {
        const end = 100 - start
        const mid = arc
            ? 50 + (c2 - start)
            : 50
        const fin = arc ? end + c1 - start : end - c1 + start
        return `M ${start} 0 C ${c1.toFixed(2)} 0, ${c2.toFixed(2)} 0, ${mid.toFixed(2)} 50 S ${fin.toFixed(2)} 100, `
            + `${end.toFixed(3)} 100`
    }
    static maxZoom = 7
    static minZoom = -12
    static mouseClickButton = 0
    static mouseRightClickButton = 2
    static mouseWheelZoomThreshold = 80
    static nodeDragEventName = "ueb-node-drag"
    static nodeDragGeneralEventName = "ueb-node-drag-general"
    static nodeRadius = 8 // px
    static nodeTitle = (name, counter) => `${name}_${counter}`
    static nodeUpdateEventName = "ueb-node-update"
    static paths = {
        actorBoundEvent: sBP("ActorBoundEvent"),
        addDelegate: sBP("AddDelegate"),
        ambientSound: sEng("AmbientSound"),
        asyncAction: sBP("AsyncAction"),
        blueprint: sEng("Blueprint"),
        blueprintGameplayTagLibrary: "/Script/GameplayTags.BlueprintGameplayTagLibrary",
        blueprintMapLibrary: sEng("BlueprintMapLibrary"),
        blueprintSetLibrary: sEng("BlueprintSetLibrary"),
        callArrayFunction: sBP("CallArrayFunction"),
        callDelegate: sBP("CallDelegate"),
        callFunction: sBP("CallFunction"),
        clearDelegate: sBP("ClearDelegate"),
        comment: sUEd("EdGraphNode_Comment"),
        commutativeAssociativeBinaryOperator: sBP("CommutativeAssociativeBinaryOperator"),
        componentBoundEvent: sBP("ComponentBoundEvent"),
        createDelegate: sBP("CreateDelegate"),
        customEvent: sBP("CustomEvent"),
        doN: sMacro("Do N"),
        doOnce: sMacro("DoOnce"),
        dynamicCast: sBP("DynamicCast"),
        eAttachmentRule: sEng("EAttachmentRule"),
        edGraph: sEng("EdGraph"),
        eDrawDebugTrace: sEng("EDrawDebugTrace"),
        eMaterialSamplerType: sEng("EMaterialSamplerType"),
        eNiagara_Float4Channel: "/Niagara/Enums/ENiagara_Float4Channel.ENiagara_Float4Channel",
        enum: sCore("Enum"),
        enumLiteral: sBP("EnumLiteral"),
        eSamplerSourceMode: sEng("ESamplerSourceMode"),
        eSearchCase: sCore("ESearchCase"),
        eSearchDir: sCore("ESearchDir"),
        eSpawnActorCollisionHandlingMethod: sEng("ESpawnActorCollisionHandlingMethod"),
        eTextureMipValueMode: sEng("ETextureMipValueMode"),
        eTraceTypeQuery: sEng("ETraceTypeQuery"),
        event: sBP("Event"),
        eWorldPositionIncludedOffsets: sEng("EWorldPositionIncludedOffsets"),
        executionSequence: sBP("ExecutionSequence"),
        flipflop: sMacro("FlipFlop"),
        forEachElementInEnum: sBP("ForEachElementInEnum"),
        forEachLoop: sMacro("ForEachLoop"),
        forEachLoopWithBreak: sMacro("ForEachLoopWithBreak"),
        forLoop: sMacro("ForLoop"),
        forLoopWithBreak: sMacro("ForLoopWithBreak"),
        functionEntry: sBP("FunctionEntry"),
        functionResult: sBP("FunctionResult"),
        gameplayTag: "/Script/GameplayTags.GameplayTag",
        getInputAxisKeyValue: sBP("GetInputAxisKeyValue"),
        ifThenElse: sBP("IfThenElse"),
        inputAxisKeyEvent: sBP("InputAxisKeyEvent"),
        inputDebugKey: "/Script/InputBlueprintNodes.K2Node_InputDebugKey",
        inputKey: sBP("InputKey"),
        inputVectorAxisEvent: sBP("InputVectorAxisEvent"),
        isValid: sMacro("IsValid"),
        kismetArrayLibrary: sEng("KismetArrayLibrary"),
        kismetMathLibrary: sEng("KismetMathLibrary"),
        kismetStringLibrary: sEng("KismetStringLibrary"),
        knot: sBP("Knot"),
        linearColor: sCore("LinearColor"),
        literal: sBP("Literal"),
        macro: sBP("MacroInstance"),
        makeArray: sBP("MakeArray"),
        makeMap: sBP("MakeMap"),
        makeSet: sBP("MakeSet"),
        makeStruct: sBP("MakeStruct"),
        materialExpressionComponentMask: sMat("ComponentMask"),
        materialExpressionConstant: sMat("Constant"),
        materialExpressionConstant2Vector: sMat("Constant2Vector"),
        materialExpressionConstant3Vector: sMat("Constant3Vector"),
        materialExpressionConstant4Vector: sMat("Constant4Vector"),
        materialExpressionFunctionInput: sMat("FunctionInput"),
        materialExpressionLogarithm: "/Script/InterchangeImport.MaterialExpressionLogarithm",
        materialExpressionLogarithm10: sMat("Logarithm10"),
        materialExpressionLogarithm2: sMat("Logarithm2"),
        materialExpressionMaterialFunctionCall: sMat("MaterialFunctionCall"),
        materialExpressionSquareRoot: sMat("SquareRoot"),
        materialExpressionSubtract: sMat("Subtract"),
        materialExpressionTextureCoordinate: sMat("TextureCoordinate"),
        materialExpressionTextureSample: sMat("TextureSample"),
        materialExpressionWorldPosition: sMat("WorldPosition"),
        materialGraphNode: sUEd("MaterialGraphNode"),
        materialGraphNodeComment: sUEd("MaterialGraphNode_Comment"),
        metasoundEditorGraphExternalNode: "/Script/MetasoundEditor.MetasoundEditorGraphExternalNode",
        multiGate: sBP("MultiGate"),
        niagaraBool: sNiag("NiagaraBool"),
        niagaraClipboardContent: sNiagEd("NiagaraClipboardContent"),
        niagaraDataInterfaceCollisionQuery: sNiag("NiagaraDataInterfaceCollisionQuery"),
        niagaraDataInterfaceCurlNoise: sNiag("NiagaraDataInterfaceCurlNoise"),
        niagaraDataInterfaceVolumeTexture: sNiag("NiagaraDataInterfaceVolumeTexture"),
        niagaraFloat: sNiag("NiagaraFloat"),
        niagaraInt32: sNiag("NiagaraInt32"),
        niagaraNodeConvert: sNiagEd("NiagaraNodeConvert"),
        niagaraNodeFunctionCall: sNiagEd("NiagaraNodeFunctionCall"),
        niagaraNodeInput: sNiagEd("NiagaraNodeInput"),
        niagaraNodeOp: sNiagEd("NiagaraNodeOp"),
        niagaraParameterMap: sNiag("NiagaraParameterMap"),
        niagaraPosition: sNiag("NiagaraPosition"),
        pawn: sEng("Pawn"),
        pcgEditorGraphNode: sPCGEd("PCGEditorGraphNode"),
        pcgEditorGraphNodeInput: sPCGEd("PCGEditorGraphNodeInput"),
        pcgEditorGraphNodeOutput: sPCGEd("PCGEditorGraphNodeOutput"),
        pcgHiGenGridSizeSettings: sPCG("PCGHiGenGridSizeSettings"),
        pcgSubgraphSettings: sPCG("PCGSubgraphSettings"),
        promotableOperator: sBP("PromotableOperator"),
        quat4f: sCore("Quat4f"),
        removeDelegate: sBP("RemoveDelegate"),
        reverseForEachLoop: sMacro("ReverseForEachLoop"),
        rotator: sCore("Rotator"),
        select: sBP("Select"),
        self: sBP("Self"),
        slateBlueprintLibrary: "/Script/UMG.SlateBlueprintLibrary",
        soundCueGraphNode: "/Script/AudioEditor.SoundCueGraphNode",
        soundNodeWavePlayer: sEng("SoundNodeWavePlayer"),
        spawnActorFromClass: sBP("SpawnActorFromClass"),
        switchEnum: sBP("SwitchEnum"),
        switchGameplayTag: "/Script/GameplayTagsEditor.GameplayTagsK2Node_SwitchGameplayTag",
        switchInteger: sBP("SwitchInteger"),
        switchName: sBP("SwitchName"),
        switchString: sBP("SwitchString"),
        timeline: sBP("Timeline"),
        timeManagementBlueprintLibrary: "/Script/TimeManagement.TimeManagementBlueprintLibrary",
        transform: sCore("Transform"),
        typedElementHandleLibrary: "/Script/TypedElementFramework.TypedElementHandleLibrary",
        userDefinedEnum: sEng("UserDefinedEnum"),
        variableGet: sBP("VariableGet"),
        variableSet: sBP("VariableSet"),
        vector: sCore("Vector"),
        vector2D: sCore("Vector2D"),
        vector2f: sCore("Vector2f"),
        vector3f: sCore("Vector3f"),
        vector4f: sCore("Vector4f"),
        whileLoop: sMacro("WhileLoop"),
    }
    static pinInputWrapWidth = 145 // px
    static pinUpdateEventName = "ueb-pin-update"
    static removeEventName = "ueb-element-delete"
    static scale = {
        [-12]: 0.133333,
        [-11]: 0.166666,
        [-10]: 0.2,
        [-9]: 0.233333,
        [-8]: 0.266666,
        [-7]: 0.3,
        [-6]: 0.333333,
        [-5]: 0.375,
        [-4]: 0.5,
        [-3]: 0.675,
        [-2]: 0.75,
        [-1]: 0.875,
        0: 1,
        1: 1.25,
        2: 1.375,
        3: 1.5,
        4: 1.675,
        5: 1.75,
        6: 1.875,
        7: 2,
    }
    static smoothScrollTime = 1000 // ms
    static stringEscapedCharacters = /["\\]/g // Try to remove
    static subObjectAttributeNamePrefix = "#SubObject"
    /** @param {ObjectEntity} objectEntity */
    static subObjectAttributeNameFromEntity = (objectEntity, nameOnly = false) =>
        this.subObjectAttributeNamePrefix + (!nameOnly && objectEntity.Class ? `_${objectEntity.Class.type}` : "")
        + "_" + objectEntity.Name
    /** @param {ObjectReferenceEntity} objectReferenceEntity */
    static subObjectAttributeNameFromReference = (objectReferenceEntity, nameOnly = false) =>
        this.subObjectAttributeNamePrefix + (!nameOnly ? "_" + objectReferenceEntity.type : "")
        + "_" + objectReferenceEntity.path
    static subObjectAttributeNameFromName = name => this.subObjectAttributeNamePrefix + "_" + name
    static switchTargetPattern = /\/Script\/[\w\.\/\:]+K2Node_Switch([A-Z]\w+)+/
    static trackingMouseEventName = {
        begin: "ueb-tracking-mouse-begin",
        end: "ueb-tracking-mouse-end",
    }
    static unescapedBackslash = /(?<=(?:[^\\]|^)(?:\\\\)*)\\(?!\\)/ // Try to remove
    static windowApplyEventName = "ueb-window-apply"
    static windowApplyButtonText = "OK"
    static windowCancelEventName = "ueb-window-cancel"
    static windowCancelButtonText = "Cancel"
    static windowCloseEventName = "ueb-window-close"
    static CommonEnums = {
        [this.paths.eAttachmentRule]: [
            "KeepRelative",
            "KeepWorld",
            "SnapToTarget",
        ],
        [this.paths.eDrawDebugTrace]: ["None", "ForOneFrame", "ForDuration", "Persistent"],
        [this.paths.eMaterialSamplerType]: [
            "Color",
            "Grayscale",
            "Alpha",
            "Normal",
            "Masks",
            "Distance Field Font",
            "Linear Color",
            "Linear Grayscale",
            "Data",
            "External",
            "Virtual Color",
            "Virtual Grayscale",
            "Virtual Alpha",
            "Virtual Normal",
            "Virtual Mask",
            "Virtual Linear Color",
            "Virtual Linear Grayscale",
        ],
        [this.paths.eNiagara_Float4Channel]: [
            ["NewEnumerator0", "R"],
            ["NewEnumerator1", "G"],
            ["NewEnumerator2", "B"],
            ["NewEnumerator3", "A"],
        ],
        [this.paths.eSamplerSourceMode]: ["From texture asset", "Shared: Wrap", "Shared: Clamp", "Hidden"],
        [this.paths.eSearchCase]: ["CaseSensitive", "IgnoreCase"],
        [this.paths.eWorldPositionIncludedOffsets]: [
            "Absolute World Position (Including Material Shader Offsets)",
            "Absolute World Position (Excluding Material Shader Offsets)",
            "Camera Relative World Position (Including Material Shader Offsets)",
            "Camera Relative World Position (Excluding Material Shader Offsets)",
        ],
        [this.paths.eSearchDir]: ["FromStart", "FromEnd"],
        [this.paths.eSpawnActorCollisionHandlingMethod]: [
            ["Undefined", "Default"],
            ["AlwaysSpawn", "Always Spawn, Ignore Collisions"],
            ["AdjustIfPossibleButAlwaysSpawn", "Try To Adjust Location, But Always Spawn"],
            ["AdjustIfPossibleButDontSpawnIfColliding", "Try To Adjust Location, Don't Spawn If Still Colliding"],
            ["DontSpawnIfColliding", "Do Not Spawn"],
        ],
        [this.paths.eTextureMipValueMode]: [
            "None (use computed mip level)",
            "MipLevel (absolute, 0 is full resolution)",
            "MipBias (relative to the computed mip level)",
            "Derivative (explicit derivative to compute mip level)",
        ],
        [this.paths.eTraceTypeQuery]: [["TraceTypeQuery1", "Visibility"], ["TraceTypeQuery2", "Camera"]]
    }
    static ModifierKeys = [
        "Ctrl",
        "Shift",
        "Alt",
        "Meta",
    ]
    static rgba = ["R", "G", "B", "A"]
    static Keys = {
        /* UE name: JS name */
        ...Object.fromEntries(sameKeys.map(k => [k, k])),
        ...Object.fromEntries(digitWords.flatMap((w, i) => [[w, `Digit${i}`], [`NumPad${w}`, `Numpad${i}`]])),
        ...Object.fromEntries(Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)).map(c => [c, `Key${c}`])),
        LeftControl: "ControlLeft",
        RightControl: "ControlRight",
        LeftShift: "ShiftLeft",
        RightShift: "ShiftRight",
        LeftAlt: "AltLeft",
        RightAlt: "AltRight",
        Multiply: "NumpadMultiply",
        Add: "NumpadAdd",
        Subtract: "NumpadSubtract",
        Decimal: "NumpadDecimal",
        Divide: "NumpadDivide",
    }
}
