import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acceptGrantRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptedAt: {
      displayName: 'AcceptedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    grantStatus: {
      displayName: 'GrantStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantTitle: {
      displayName: 'GrantTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresUrgency: {
      displayName: 'RequiresUrgency';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Accepts a pending grant request and transitions it to accepted status, optionally linking it to a new matter.
   */
  export interface Params {
    readonly acceptedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantTitle: ActionParam.PrimitiveType<'string'>;

    readonly requestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresUrgency?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Accepts a pending grant request and transitions it to accepted status, optionally linking it to a new matter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acceptGrantRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acceptGrantRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Accepts a pending grant request and transitions it to accepted status, optionally linking it to a new matter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [acceptedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grantStatus
 * @param {ActionParam.PrimitiveType<"string">} grantTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresUrgency]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acceptGrantRequest extends ActionDefinition<acceptGrantRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acceptGrantRequest';
    description: 'Accepts a pending grant request and transitions it to accepted status, optionally linking it to a new matter.';
    displayName: 'Accept Grant Request';
    modifiedEntities: {
      GrantRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: acceptGrantRequest.ParamsDefinition;
    rid: 'ri.action.accept-grant-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'accept-grant-request';

    signatures: acceptGrantRequest.Signatures;
  };
  apiName: 'acceptGrantRequest';
  type: 'action';
  unsanitizedApiName: 'accept-grant-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const acceptGrantRequest: acceptGrantRequest = {
  apiName: 'acceptGrantRequest',
  type: 'action',
  unsanitizedApiName: 'accept-grant-request',
  osdkMetadata: $osdkMetadata,
};
