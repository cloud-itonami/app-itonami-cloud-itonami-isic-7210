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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7210 under ADR-2608130100 and ADR-0093.",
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

export const objStudyIntake = defineObject({
  apiName: "StudyIntake",
  displayName: "Study Intake",
  pluralDisplayName: "Study Intakes",
  description: "A submitted research study proposal or project intake record entering the R&D lab pipeline for ISIC 7210 natural sciences and engineering research.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    abstract: str(),
    disciplineCode: str(),
    submittedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityEvidence = defineObject({
  apiName: "IntegrityEvidence",
  displayName: "Research Integrity Evidence",
  pluralDisplayName: "Research Integrity Evidences",
  description: "Evidence artifacts and assessments collected during research-integrity evaluation of a study, including methodology review, ethics clearance, and data provenance checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    assessmentScore: dbl(),
    reviewerId: str(),
    assessedAt: ts(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReproducibilityRisk = defineObject({
  apiName: "ReproducibilityRisk",
  displayName: "Data Reproducibility Risk",
  pluralDisplayName: "Data Reproducibility Risks",
  description: "A screening record evaluating the risk that research data cannot be independently reproduced, covering dataset availability, code accessibility, and environment specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetAvailability: dbl(),
    codeAccessibility: dbl(),
    environmentSpec: str(),
    riskLevel: str(),
    screenedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFindingsReport = defineObject({
  apiName: "FindingsReport",
  displayName: "Findings Report",
  pluralDisplayName: "Findings Reports",
  description: "A published research findings report documenting results, conclusions, and reproducibility status for a completed study under ISIC 7210.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    summaryText: str(),
    publishedAt: ts(),
    isPublic: bool(),
    citationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchOperator = defineObject({
  apiName: "ResearchOperator",
  displayName: "Research Operator",
  pluralDisplayName: "Research Operators",
  description: "A licensed or qualified research operator who runs, maintains, or improves the R&D lab actor instance, retaining full data sovereignty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseId: str(),
    registeredAt: ts(),
    isActive: bool(),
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
  description: "An immutable ledger entry recording a governance-relevant event such as a study approval, integrity flag, risk escalation, or report publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStudyHasIntegrityEvidence = defineLink({
  apiName: "studyHasIntegrityEvidence",
  one: {
    object: objStudyIntake,
    metadata: {
      apiName: "integrityEvidenceRecords",
      displayName: "integrityEvidenceRecords",
      pluralDisplayName: "integrityEvidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityEvidence,
    metadata: {
      apiName: "parentStudy",
      displayName: "parentStudy",
      pluralDisplayName: "parentStudy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudyHasReproducibilityRisk = defineLink({
  apiName: "studyHasReproducibilityRisk",
  one: {
    object: objStudyIntake,
    metadata: {
      apiName: "reproducibilityRiskRecords",
      displayName: "reproducibilityRiskRecords",
      pluralDisplayName: "reproducibilityRiskRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReproducibilityRisk,
    metadata: {
      apiName: "parentStudy",
      displayName: "parentStudy",
      pluralDisplayName: "parentStudy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudyYieldsFindingsReport = defineLink({
  apiName: "studyYieldsFindingsReport",
  one: {
    object: objStudyIntake,
    metadata: {
      apiName: "findingsReports",
      displayName: "findingsReports",
      pluralDisplayName: "findingsReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFindingsReport,
    metadata: {
      apiName: "parentStudy",
      displayName: "parentStudy",
      pluralDisplayName: "parentStudy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesStudy = defineLink({
  apiName: "operatorManagesStudy",
  one: {
    object: objResearchOperator,
    metadata: {
      apiName: "managedStudies",
      displayName: "managedStudies",
      pluralDisplayName: "managedStudies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudyIntake,
    metadata: {
      apiName: "managingOperator",
      displayName: "managingOperator",
      pluralDisplayName: "managingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryReferencesStudy = defineLink({
  apiName: "ledgerEntryReferencesStudy",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencedStudies",
      displayName: "referencedStudies",
      pluralDisplayName: "referencedStudies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudyIntake,
    metadata: {
      apiName: "sourceLedgerEntry",
      displayName: "sourceLedgerEntry",
      pluralDisplayName: "sourceLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitStudyIntake = defineCreateObjectAction({
  objectType: objStudyIntake,
  apiName: "submit-study-intake",
  displayName: "Submit Study Intake",
  description: "Creates a new study intake record from a submitted research proposal, validating required fields and initiating the integrity assessment pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    abstract: reqStr(),
    disciplineCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveStudyIntake = defineCreateObjectAction({
  objectType: objStudyIntake,
  apiName: "approve-study-intake",
  displayName: "Approve Study Intake",
  description: "Marks a study intake as approved after integrity evidence review passes, enabling progression to data collection and reproducibility screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    abstract: reqStr(),
    disciplineCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagIntegrityEvidence = defineCreateObjectAction({
  objectType: objIntegrityEvidence,
  apiName: "flag-integrity-evidence",
  displayName: "Flag Integrity Evidence",
  description: "Flags a specific integrity evidence record for additional review, creating an audit ledger entry and notifying the responsible research operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    assessmentScore: reqDbl(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateReproducibilityRisk = defineCreateObjectAction({
  objectType: objReproducibilityRisk,
  apiName: "escalate-reproducibility-risk",
  displayName: "Escalate Reproducibility Risk",
  description: "Escalates a reproducibility risk screening to a higher review tier when the combined dataset and code accessibility scores fall below threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetAvailability: reqDbl(),
    codeAccessibility: reqDbl(),
    environmentSpec: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishFindingsReport = defineCreateObjectAction({
  objectType: objFindingsReport,
  apiName: "publish-findings-report",
  displayName: "Publish Findings Report",
  description: "Publishes a completed findings report, setting public accessibility and recording the publication event in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    summaryText: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateResearchOperator = defineCreateObjectAction({
  objectType: objResearchOperator,
  apiName: "deactivate-research-operator",
  displayName: "Deactivate Research Operator",
  description: "Deactivates a research operator account, revoking active status and triggering a governance audit entry for the operator's managed studies.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseId: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
