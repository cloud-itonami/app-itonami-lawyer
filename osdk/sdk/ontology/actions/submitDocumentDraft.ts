import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitDocumentDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aiAssisted: {
      displayName: 'AiAssisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftStatus: {
      displayName: 'DraftStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftTitle: {
      displayName: 'DraftTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Submits a document draft for review within its matter workspace, updating draft status.
   */
  export interface Params {
    readonly aiAssisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftStatus: ActionParam.PrimitiveType<'string'>;

    readonly draftTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a document draft for review within its matter workspace, updating draft status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitDocumentDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitDocumentDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a document draft for review within its matter workspace, updating draft status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [aiAssisted]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftStatus
 * @param {ActionParam.PrimitiveType<"string">} draftTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} wordCount
 */
export interface submitDocumentDraft extends ActionDefinition<submitDocumentDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitDocumentDraft';
    description: 'Submits a document draft for review within its matter workspace, updating draft status.';
    displayName: 'Submit Document Draft';
    modifiedEntities: {
      DocumentDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: submitDocumentDraft.ParamsDefinition;
    rid: 'ri.action.submit-document-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-document-draft';

    signatures: submitDocumentDraft.Signatures;
  };
  apiName: 'submitDocumentDraft';
  type: 'action';
  unsanitizedApiName: 'submit-document-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitDocumentDraft: submitDocumentDraft = {
  apiName: 'submitDocumentDraft',
  type: 'action',
  unsanitizedApiName: 'submit-document-draft',
  osdkMetadata: $osdkMetadata,
};
