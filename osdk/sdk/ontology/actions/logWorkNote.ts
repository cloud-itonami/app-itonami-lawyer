import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logWorkNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hoursLogged: {
      displayName: 'HoursLogged';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isBillable: {
      displayName: 'IsBillable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    logNote: {
      displayName: 'LogNote';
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
  };

  /**
   * Records a time-tracking entry against a legal matter with hours and narrative.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoursLogged: ActionParam.PrimitiveType<'double'>;

    readonly isBillable: ActionParam.PrimitiveType<'boolean'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly logNote: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a time-tracking entry against a legal matter with hours and narrative.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logWorkNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logWorkNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a time-tracking entry against a legal matter with hours and narrative.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hoursLogged
 * @param {ActionParam.PrimitiveType<"boolean">} isBillable
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"string">} logNote
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logWorkNote extends ActionDefinition<logWorkNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logWorkNote';
    description: 'Records a time-tracking entry against a legal matter with hours and narrative.';
    displayName: 'Log Work Note';
    modifiedEntities: {
      WorkLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: logWorkNote.ParamsDefinition;
    rid: 'ri.action.log-work-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-work-note';

    signatures: logWorkNote.Signatures;
  };
  apiName: 'logWorkNote';
  type: 'action';
  unsanitizedApiName: 'log-work-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const logWorkNote: logWorkNote = {
  apiName: 'logWorkNote',
  type: 'action',
  unsanitizedApiName: 'log-work-note',
  osdkMetadata: $osdkMetadata,
};
