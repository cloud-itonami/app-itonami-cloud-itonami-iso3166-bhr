export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bhr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bhrmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bhr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bahrain Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs the Kingdom of Bahrain public-sector market-entry, procurement compliance, and national cultural-catalog lifecycle through ISO 3166-1 BHR-scoped entities, statute verification, and audit-ledge" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bhr-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BahrainEntity": "entityId",
  "StatuteRecord": "statuteId",
  "CultureCatalogEntry": "catalogEntryId",
  "CompliancePhase": "phaseId",
  "AuditLedgerEntry": "ledgerEntryId",
  "MarketEntryRegistry": "registryId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statute-source": {
    "objectType": "StatuteRecord",
    "primaryKey": "statuteId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "register-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "sync-market-entry-registry": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
