import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createMatterWorkspace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    matterCount: {
      displayName: 'MatterCount';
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
    workspaceName: {
      displayName: 'WorkspaceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workspaceType: {
      displayName: 'WorkspaceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new workspace to group related matters for focused attorney workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly matterCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workspaceName: ActionParam.PrimitiveType<'string'>;

    readonly workspaceType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new workspace to group related matters for focused attorney workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createMatterWorkspace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createMatterWorkspace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new workspace to group related matters for focused attorney workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"integer">} [matterCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workspaceName
 * @param {ActionParam.PrimitiveType<"string">} workspaceType
 */
export interface createMatterWorkspace extends ActionDefinition<createMatterWorkspace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createMatterWorkspace';
    description: 'Creates a new workspace to group related matters for focused attorney workflow.';
    displayName: 'Create Matter Workspace';
    modifiedEntities: {
      MatterWorkspace: {
        created: true;
        modified: false;
      };
    };
    parameters: createMatterWorkspace.ParamsDefinition;
    rid: 'ri.action.create-matter-workspace';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-matter-workspace';

    signatures: createMatterWorkspace.Signatures;
  };
  apiName: 'createMatterWorkspace';
  type: 'action';
  unsanitizedApiName: 'create-matter-workspace';
  osdkMetadata: typeof $osdkMetadata;
}

export const createMatterWorkspace: createMatterWorkspace = {
  apiName: 'createMatterWorkspace',
  type: 'action',
  unsanitizedApiName: 'create-matter-workspace',
  osdkMetadata: $osdkMetadata,
};
