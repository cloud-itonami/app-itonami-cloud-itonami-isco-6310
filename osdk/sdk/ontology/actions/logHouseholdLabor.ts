import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHouseholdLabor {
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
    hoursWorked: {
      displayName: 'HoursWorked';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    householdId: {
      displayName: 'HouseholdId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isRecurring: {
      displayName: 'IsRecurring';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    laborLogId: {
      displayName: 'LaborLogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logTimestamp: {
      displayName: 'LogTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taskDescription: {
      displayName: 'TaskDescription';
      multiplicity: false;
      nullable: false;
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
    workerId: {
      displayName: 'WorkerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a labor activity entry for a household member.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoursWorked: ActionParam.PrimitiveType<'double'>;

    readonly householdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isRecurring?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly laborLogId: ActionParam.PrimitiveType<'string'>;

    readonly logTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a labor activity entry for a household member.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHouseholdLabor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHouseholdLabor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a labor activity entry for a household member.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hoursWorked
 * @param {ActionParam.PrimitiveType<"string">} [householdId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecurring]
 * @param {ActionParam.PrimitiveType<"string">} laborLogId
 * @param {ActionParam.PrimitiveType<"timestamp">} [logTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerId
 */
export interface logHouseholdLabor extends ActionDefinition<logHouseholdLabor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHouseholdLabor';
    description: 'Record a labor activity entry for a household member.';
    displayName: 'Log Household Labor';
    modifiedEntities: {
      HouseholdLaborLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logHouseholdLabor.ParamsDefinition;
    rid: 'ri.action.log-household-labor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-household-labor';

    signatures: logHouseholdLabor.Signatures;
  };
  apiName: 'logHouseholdLabor';
  type: 'action';
  unsanitizedApiName: 'log-household-labor';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHouseholdLabor: logHouseholdLabor = {
  apiName: 'logHouseholdLabor',
  type: 'action',
  unsanitizedApiName: 'log-household-labor',
  osdkMetadata: $osdkMetadata,
};
