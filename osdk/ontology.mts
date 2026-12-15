import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6310 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFarmingHousehold = defineObject({
  apiName: "FarmingHousehold",
  displayName: "Farming Household",
  pluralDisplayName: "Farming Households",
  description: "A subsistence-farming household unit that owns and operates crop plots, labor records, and supply coordination under the governor-gated actor.",
  primaryKeyPropertyApiName: "householdId",
  titlePropertyApiName: "householdId",
  implementsInterfaces: interfaceMapping,
  properties: {
    householdId: str(),
    householdName: str(),
    regionCode: str(),
    populationSize: int(),
    foodSecurityLevel: str(),
    registrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropPlotRecord = defineObject({
  apiName: "CropPlotRecord",
  displayName: "Crop Plot Record",
  pluralDisplayName: "Crop Plot Records",
  description: "A record of a specific crop plot managed by a farming household, including planting, harvest, and soil data.",
  primaryKeyPropertyApiName: "plotRecordId",
  titlePropertyApiName: "plotRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    plotRecordId: str(),
    plotName: str(),
    areaHectares: dbl(),
    primaryCropType: str(),
    lastHarvestDate: ts(),
    soilQualityScore: dbl(),
    householdId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHouseholdLaborLog = defineObject({
  apiName: "HouseholdLaborLog",
  displayName: "Household Labor Log",
  pluralDisplayName: "Household Labor Logs",
  description: "A log entry recording labor allocation and activity within a farming household.",
  primaryKeyPropertyApiName: "laborLogId",
  titlePropertyApiName: "laborLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    laborLogId: str(),
    workerId: str(),
    taskDescription: str(),
    hoursWorked: dbl(),
    logTimestamp: ts(),
    isRecurring: bool(),
    householdId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationEntry = defineObject({
  apiName: "SupplyCoordinationEntry",
  displayName: "Supply Coordination Entry",
  pluralDisplayName: "Supply Coordination Entrys",
  description: "A record of supply procurement, distribution, or coordination activities for a farming household.",
  primaryKeyPropertyApiName: "supplyEntryId",
  titlePropertyApiName: "supplyEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyEntryId: str(),
    supplyType: str(),
    quantity: dbl(),
    sourceDescription: str(),
    coordinationDate: ts(),
    isApproved: bool(),
    householdId: str(),
    decisionRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionRecord = defineObject({
  apiName: "GovernorDecisionRecord",
  displayName: "Governor Decision Record",
  pluralDisplayName: "Governor Decision Records",
  description: "A record of a governor decision within the itonami actor pipeline, including approval, escalation, or hold outcomes.",
  primaryKeyPropertyApiName: "decisionRecordId",
  titlePropertyApiName: "decisionRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionRecordId: str(),
    decisionOutcome: str(),
    pipelineStage: str(),
    confidenceScore: dbl(),
    requiresHumanReview: bool(),
    decisionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording state transitions and actions within the subsistence farm actor system.",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    actorId: str(),
    eventType: str(),
    payloadHash: str(),
    entryTimestamp: ts(),
    isImmutable: bool(),
    decisionRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHouseholdOwnsPlot = defineLink({
  apiName: "householdOwnsPlot",
  one: {
    object: objFarmingHousehold,
    metadata: {
      apiName: "ownedPlots",
      displayName: "ownedPlots",
      pluralDisplayName: "ownedPlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropPlotRecord,
    metadata: {
      apiName: "owningHousehold",
      displayName: "owningHousehold",
      pluralDisplayName: "owningHousehold",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "householdId",
});

export const linkHouseholdMaintainsLaborLog = defineLink({
  apiName: "householdMaintainsLaborLog",
  one: {
    object: objFarmingHousehold,
    metadata: {
      apiName: "laborLogs",
      displayName: "laborLogs",
      pluralDisplayName: "laborLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHouseholdLaborLog,
    metadata: {
      apiName: "maintainingHousehold",
      displayName: "maintainingHousehold",
      pluralDisplayName: "maintainingHousehold",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "householdId",
});

export const linkHouseholdCoordinatesSupply = defineLink({
  apiName: "householdCoordinatesSupply",
  one: {
    object: objFarmingHousehold,
    metadata: {
      apiName: "supplyEntries",
      displayName: "supplyEntries",
      pluralDisplayName: "supplyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyCoordinationEntry,
    metadata: {
      apiName: "coordinatingHousehold",
      displayName: "coordinatingHousehold",
      pluralDisplayName: "coordinatingHousehold",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "householdId",
});

export const linkGovernorReviewsDecision = defineLink({
  apiName: "governorReviewsDecision",
  one: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "reviewedSupplyEntries",
      displayName: "reviewedSupplyEntries",
      pluralDisplayName: "reviewedSupplyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyCoordinationEntry,
    metadata: {
      apiName: "reviewingGovernor",
      displayName: "reviewingGovernor",
      pluralDisplayName: "reviewingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionRecordId",
});

export const linkActorRecordsAudit = defineLink({
  apiName: "actorRecordsAudit",
  one: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordingActor",
      displayName: "recordingActor",
      pluralDisplayName: "recordingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionRecordId",
});

export const actionRegisterFarmingHousehold = defineCreateObjectAction({
  objectType: objFarmingHousehold,
  apiName: "register-farming-household",
  displayName: "Register Farming Household",
  description: "Register a new subsistence farming household with initial population and region data.",
  status: "active",
  parameterConfiguration: {
    householdId: reqStr(),
    householdName: reqStr(),
    regionCode: reqStr(),
    populationSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCropPlot = defineCreateObjectAction({
  objectType: objCropPlotRecord,
  apiName: "record-crop-plot",
  displayName: "Record Crop Plot",
  description: "Create or update a crop plot record associated with a farming household.",
  status: "active",
  parameterConfiguration: {
    plotRecordId: reqStr(),
    plotName: reqStr(),
    areaHectares: reqDbl(),
    primaryCropType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogHouseholdLabor = defineCreateObjectAction({
  objectType: objHouseholdLaborLog,
  apiName: "log-household-labor",
  displayName: "Log Household Labor",
  description: "Record a labor activity entry for a household member.",
  status: "active",
  parameterConfiguration: {
    laborLogId: reqStr(),
    workerId: reqStr(),
    taskDescription: reqStr(),
    hoursWorked: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyEntry = defineCreateObjectAction({
  objectType: objSupplyCoordinationEntry,
  apiName: "coordinate-supply-entry",
  displayName: "Coordinate Supply Entry",
  description: "Create a new supply coordination entry for procurement or distribution tracking.",
  status: "active",
  parameterConfiguration: {
    supplyEntryId: reqStr(),
    supplyType: reqStr(),
    quantity: reqDbl(),
    sourceDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "submit-governor-decision",
  displayName: "Submit Governor Decision",
  description: "Submit a governor decision outcome through the itonami actor pipeline.",
  status: "active",
  parameterConfiguration: {
    decisionRecordId: reqStr(),
    decisionOutcome: reqStr(),
    pipelineStage: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedger = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger",
  displayName: "Append Audit Ledger",
  description: "Append an immutable audit entry to the ledger for state transition tracking.",
  status: "active",
  parameterConfiguration: {
    auditEntryId: reqStr(),
    actorId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
