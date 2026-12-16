export const REPO_FULL_NAME = "cloud-itonami/app-itonami-lawyer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-lawyer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lawyerattorneyportal" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLawyer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lawyer Attorney Portal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an attorney-facing legal practice portal covering matter workspaces, grant requests, document drafts, work logs, and attorney profiles." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "lawyerAttorneyPortalToRepositoryAnchor",
    "fromObject": "LegalMatter",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "lawyerAttorneyPortalToCanonicalParent",
    "fromObject": "LegalMatter",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/lawyer-attorney-portal-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalMatter": "entityId",
  "MatterWorkspace": "entityId",
  "GrantRequest": "entityId",
  "DocumentDraft": "entityId",
  "WorkLogEntry": "entityId",
  "AttorneyProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-matter-workspace": {
    "objectType": "MatterWorkspace",
    "primaryKey": "entityId"
  },
  "submit-document-draft": {
    "objectType": "DocumentDraft",
    "primaryKey": "entityId"
  },
  "log-work-note": {
    "objectType": "WorkLogEntry",
    "primaryKey": "entityId"
  },
  "accept-grant-request": {
    "objectType": "GrantRequest",
    "primaryKey": "entityId"
  },
  "close-legal-matter": {
    "objectType": "LegalMatter",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
