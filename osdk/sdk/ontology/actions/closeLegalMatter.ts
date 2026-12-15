import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeLegalMatter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closedAt: {
      displayName: 'ClosedAt';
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
    matterStatus: {
      displayName: 'MatterStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterTitle: {
      displayName: 'MatterTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterType: {
      displayName: 'MatterType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Closes an open or in-progress matter, setting the closedAt timestamp and finalizing status.
   */
  export interface Params {
    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly matterStatus: ActionParam.PrimitiveType<'string'>;

    readonly matterTitle: ActionParam.PrimitiveType<'string'>;

    readonly matterType: ActionParam.PrimitiveType<'string'>;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes an open or in-progress matter, setting the closedAt timestamp and finalizing status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeLegalMatter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeLegalMatter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes an open or in-progress matter, setting the closedAt timestamp and finalizing status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} matterStatus
 * @param {ActionParam.PrimitiveType<"string">} matterTitle
 * @param {ActionParam.PrimitiveType<"string">} matterType
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeLegalMatter extends ActionDefinition<closeLegalMatter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeLegalMatter';
    description: 'Closes an open or in-progress matter, setting the closedAt timestamp and finalizing status.';
    displayName: 'Close Legal Matter';
    modifiedEntities: {
      LegalMatter: {
        created: true;
        modified: false;
      };
    };
    parameters: closeLegalMatter.ParamsDefinition;
    rid: 'ri.action.close-legal-matter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-legal-matter';

    signatures: closeLegalMatter.Signatures;
  };
  apiName: 'closeLegalMatter';
  type: 'action';
  unsanitizedApiName: 'close-legal-matter';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeLegalMatter: closeLegalMatter = {
  apiName: 'closeLegalMatter',
  type: 'action',
  unsanitizedApiName: 'close-legal-matter',
  osdkMetadata: $osdkMetadata,
};
