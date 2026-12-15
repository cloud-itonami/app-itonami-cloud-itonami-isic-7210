export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7210" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-721-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic7210rdlabontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7210" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 7210 Research Lab Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an open-source R&D-lab actor covering study intake, research-integrity evidence assessment, data-reproducibility-risk screening, and findings-report publication for natural sciences and e" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-7210-rd-lab-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudyIntake": "entityId",
  "IntegrityEvidence": "entityId",
  "ReproducibilityRisk": "entityId",
  "FindingsReport": "entityId",
  "ResearchOperator": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-study-intake": {
    "objectType": "StudyIntake",
    "primaryKey": "entityId"
  },
  "approve-study-intake": {
    "objectType": "StudyIntake",
    "primaryKey": "entityId"
  },
  "flag-integrity-evidence": {
    "objectType": "IntegrityEvidence",
    "primaryKey": "entityId"
  },
  "escalate-reproducibility-risk": {
    "objectType": "ReproducibilityRisk",
    "primaryKey": "entityId"
  },
  "publish-findings-report": {
    "objectType": "FindingsReport",
    "primaryKey": "entityId"
  },
  "deactivate-research-operator": {
    "objectType": "ResearchOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
