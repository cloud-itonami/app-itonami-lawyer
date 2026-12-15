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
  description: "Common governed interface for cloud-itonami/app-itonami-lawyer under ADR-2608130100 and ADR-0093.",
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

export const objLegalMatter = defineObject({
  apiName: "LegalMatter",
  displayName: "Legal Matter",
  pluralDisplayName: "Legal Matters",
  description: "A legal matter or case assigned to an attorney, representing the core unit of legal work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterStatus: str(),
    matterType: str(),
    priorityLevel: int(),
    openedAt: ts(),
    closedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrantRequest = defineObject({
  apiName: "GrantRequest",
  displayName: "Grant Request",
  pluralDisplayName: "Grant Requests",
  description: "An incoming grant or engagement request that an attorney can accept or decline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantTitle: str(),
    grantStatus: str(),
    requestedAt: ts(),
    acceptedAt: ts(),
    estimatedHours: dbl(),
    requiresUrgency: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentDraft = defineObject({
  apiName: "DocumentDraft",
  displayName: "Document Draft",
  pluralDisplayName: "Document Drafts",
  description: "An AI-assisted or manually authored document draft associated with a legal matter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftTitle: str(),
    draftStatus: str(),
    documentType: str(),
    wordCount: int(),
    generatedAt: ts(),
    aiAssisted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkLogEntry = defineObject({
  apiName: "WorkLogEntry",
  displayName: "Work Log Entry",
  pluralDisplayName: "Work Log Entrys",
  description: "A time-tracking entry logged by an attorney against a specific matter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logDescription: str(),
    hoursLogged: dbl(),
    loggedAt: ts(),
    isBillable: bool(),
    activityCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttorneyProfile = defineObject({
  apiName: "AttorneyProfile",
  displayName: "Attorney Profile",
  pluralDisplayName: "Attorney Profiles",
  description: "Profile record for an attorney operating within the portal, including practice areas and availability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    practiceAreas: str(),
    barNumber: str(),
    hourlyRate: dbl(),
    isAcceptingGrants: bool(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatterWorkspace = defineObject({
  apiName: "MatterWorkspace",
  displayName: "Matter Workspace",
  pluralDisplayName: "Matter Workspaces",
  description: "A workspace aggregation that groups related matters, drafts, and logs for a focused working context.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    workspaceType: str(),
    isActive: bool(),
    matterCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterHasWorkLog = defineLink({
  apiName: "matterHasWorkLog",
  one: {
    object: objLegalMatter,
    metadata: {
      apiName: "workLogEntries",
      displayName: "workLogEntries",
      pluralDisplayName: "workLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkLogEntry,
    metadata: {
      apiName: "parentMatter",
      displayName: "parentMatter",
      pluralDisplayName: "parentMatter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterHasDocumentDraft = defineLink({
  apiName: "matterHasDocumentDraft",
  one: {
    object: objLegalMatter,
    metadata: {
      apiName: "documentDrafts",
      displayName: "documentDrafts",
      pluralDisplayName: "documentDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentDraft,
    metadata: {
      apiName: "parentMatter",
      displayName: "parentMatter",
      pluralDisplayName: "parentMatter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrantRequestLinkedToMatter = defineLink({
  apiName: "grantRequestLinkedToMatter",
  one: {
    object: objGrantRequest,
    metadata: {
      apiName: "linkedMatters",
      displayName: "linkedMatters",
      pluralDisplayName: "linkedMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalMatter,
    metadata: {
      apiName: "sourceGrant",
      displayName: "sourceGrant",
      pluralDisplayName: "sourceGrant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttorneyProfileOwnsMatter = defineLink({
  apiName: "attorneyProfileOwnsMatter",
  one: {
    object: objAttorneyProfile,
    metadata: {
      apiName: "ownedMatters",
      displayName: "ownedMatters",
      pluralDisplayName: "ownedMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalMatter,
    metadata: {
      apiName: "assignedAttorney",
      displayName: "assignedAttorney",
      pluralDisplayName: "assignedAttorney",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkspaceContainsMatter = defineLink({
  apiName: "workspaceContainsMatter",
  one: {
    object: objMatterWorkspace,
    metadata: {
      apiName: "workspaceMatters",
      displayName: "workspaceMatters",
      pluralDisplayName: "workspaceMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalMatter,
    metadata: {
      apiName: "parentWorkspace",
      displayName: "parentWorkspace",
      pluralDisplayName: "parentWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAcceptGrantRequest = defineCreateObjectAction({
  objectType: objGrantRequest,
  apiName: "accept-grant-request",
  displayName: "Accept Grant Request",
  description: "Accepts a pending grant request and transitions it to accepted status, optionally linking it to a new matter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantTitle: reqStr(),
    grantStatus: reqStr(),
    requestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitDocumentDraft = defineCreateObjectAction({
  objectType: objDocumentDraft,
  apiName: "submit-document-draft",
  displayName: "Submit Document Draft",
  description: "Submits a document draft for review, updating its status from drafting to review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    draftStatus: reqStr(),
    documentType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogWorkNote = defineCreateObjectAction({
  objectType: objWorkLogEntry,
  apiName: "log-work-note",
  displayName: "Log Work Note",
  description: "Creates a new time-tracking entry against a matter with hours and activity details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logDescription: reqStr(),
    hoursLogged: reqDbl(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseLegalMatter = defineCreateObjectAction({
  objectType: objLegalMatter,
  apiName: "close-legal-matter",
  displayName: "Close Legal Matter",
  description: "Closes an open or in-progress matter, setting the closedAt timestamp and finalizing status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    matterType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateMatterWorkspace = defineCreateObjectAction({
  objectType: objMatterWorkspace,
  apiName: "create-matter-workspace",
  displayName: "Create Matter Workspace",
  description: "Creates a new workspace to group related matters for focused attorney workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceName: reqStr(),
    workspaceType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
