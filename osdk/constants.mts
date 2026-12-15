export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6310" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-631-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.subsistencefarmhouseholdcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6310" as const;
export const ONTOLOGY_DISPLAY_NAME = "Subsistence Crop Farming Household Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 6310 subsistence crop farming households, modelling household labor, plot records, supply coordination, and governor-gated actor decisions under the itonami actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/subsistence-farm-household-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmingHousehold": "householdId",
  "CropPlotRecord": "plotRecordId",
  "HouseholdLaborLog": "laborLogId",
  "SupplyCoordinationEntry": "supplyEntryId",
  "GovernorDecisionRecord": "decisionRecordId",
  "AuditLedgerEntry": "auditEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-farming-household": {
    "objectType": "FarmingHousehold",
    "primaryKey": "householdId"
  },
  "record-crop-plot": {
    "objectType": "CropPlotRecord",
    "primaryKey": "plotRecordId"
  },
  "log-household-labor": {
    "objectType": "HouseholdLaborLog",
    "primaryKey": "laborLogId"
  },
  "coordinate-supply-entry": {
    "objectType": "SupplyCoordinationEntry",
    "primaryKey": "supplyEntryId"
  },
  "submit-governor-decision": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "decisionRecordId"
  },
  "append-audit-ledger": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "auditEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
