import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegalMatter = defineObject({
  apiName: "LegalMatter",
  displayName: "Legal Matter",
  pluralDisplayName: "Legal Matters",
  description: "A legal matter or case managed by an attorney, representing the core unit of legal work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterStatus: str(),
    priorityLevel: int(),
    estimatedHours: dbl(),
    isUrgent: bool(),
    openedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatterWorkspace = defineObject({
  apiName: "MatterWorkspace",
  displayName: "Matter Workspace",
  pluralDisplayName: "Matter Workspaces",
  description: "A collaborative workspace associated with a legal matter, containing documents, notes, and assigned personnel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    isActive: bool(),
    documentCount: int(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrantRequest = defineObject({
  apiName: "GrantRequest",
  displayName: "Grant Request",
  pluralDisplayName: "Grant Requests",
  description: "A request for legal assistance or resource allocation that must be accepted or declined by an attorney.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestTitle: str(),
    requestStatus: str(),
    requestedHours: dbl(),
    isApproved: bool(),
    submittedAt: ts(),
    decidedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentDraft = defineObject({
  apiName: "DocumentDraft",
  displayName: "Document Draft",
  pluralDisplayName: "Document Drafts",
  description: "A draft legal document produced within a matter workspace, potentially AI-assisted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftTitle: str(),
    draftStatus: str(),
    wordCount: int(),
    aiAssisted: bool(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkLogEntry = defineObject({
  apiName: "WorkLogEntry",
  displayName: "Work Log Entry",
  pluralDisplayName: "Work Log Entrys",
  description: "A time-tracking entry recording work performed on a legal matter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logNote: str(),
    hoursLogged: dbl(),
    isBillable: bool(),
    loggedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttorneyProfile = defineObject({
  apiName: "AttorneyProfile",
  displayName: "Attorney Profile",
  pluralDisplayName: "Attorney Profiles",
  description: "Profile record for an attorney practicing in the portal, including credentials and availability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    licenseNumber: str(),
    practiceArea: str(),
    activeMatterCount: int(),
    isAvailable: bool(),
    joinedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterWorkspace = defineLink({
  apiName: "matterWorkspace",
  one: {
    object: objLegalMatter,
    metadata: {
      apiName: "workspaces",
      displayName: "workspaces",
      pluralDisplayName: "workspaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatterWorkspace,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterDocumentDraft = defineLink({
  apiName: "matterDocumentDraft",
  one: {
    object: objMatterWorkspace,
    metadata: {
      apiName: "drafts",
      displayName: "drafts",
      pluralDisplayName: "drafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentDraft,
    metadata: {
      apiName: "workspace",
      displayName: "workspace",
      pluralDisplayName: "workspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterWorkLog = defineLink({
  apiName: "matterWorkLog",
  one: {
    object: objLegalMatter,
    metadata: {
      apiName: "workLogs",
      displayName: "workLogs",
      pluralDisplayName: "workLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkLogEntry,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttorneyMatterAssignment = defineLink({
  apiName: "attorneyMatterAssignment",
  one: {
    object: objAttorneyProfile,
    metadata: {
      apiName: "assignedMatters",
      displayName: "assignedMatters",
      pluralDisplayName: "assignedMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalMatter,
    metadata: {
      apiName: "attorney",
      displayName: "attorney",
      pluralDisplayName: "attorney",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrantRequestMatter = defineLink({
  apiName: "grantRequestMatter",
  one: {
    object: objGrantRequest,
    metadata: {
      apiName: "relatedMatters",
      displayName: "relatedMatters",
      pluralDisplayName: "relatedMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalMatter,
    metadata: {
      apiName: "grantRequest",
      displayName: "grantRequest",
      pluralDisplayName: "grantRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "lawyerAttorneyPortalToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "lawyerAttorneyPortalGovernedRecords",
      displayName: "lawyerAttorneyPortalGovernedRecords",
      pluralDisplayName: "lawyerAttorneyPortalGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalMatter,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "lawyerAttorneyPortalToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "lawyerAttorneyPortalDomainItems",
      displayName: "lawyerAttorneyPortalDomainItems",
      pluralDisplayName: "lawyerAttorneyPortalDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalMatter,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateMatterWorkspace = defineCreateObjectAction({
  objectType: objMatterWorkspace,
  apiName: "create-matter-workspace",
  displayName: "Create Matter Workspace",
  description: "Creates a new matter workspace linked to a legal matter, initializing document and log tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceName: reqStr(),
    isActive: reqBool(),
    documentCount: reqInt(),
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
  description: "Submits a document draft for review within its matter workspace, updating draft status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    draftStatus: reqStr(),
    wordCount: reqInt(),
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
  description: "Records a time-tracking entry against a legal matter with hours and narrative.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logNote: reqStr(),
    hoursLogged: reqDbl(),
    isBillable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcceptGrantRequest = defineCreateObjectAction({
  objectType: objGrantRequest,
  apiName: "accept-grant-request",
  displayName: "Accept Grant Request",
  description: "Approves a pending grant request, linking it to an attorney and updating its status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestTitle: reqStr(),
    requestStatus: reqStr(),
    requestedHours: reqDbl(),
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
  description: "Closes an open legal matter, setting the closedAt timestamp and deactivating its workspace.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
