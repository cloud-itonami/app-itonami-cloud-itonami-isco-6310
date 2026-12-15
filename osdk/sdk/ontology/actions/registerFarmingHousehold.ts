import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFarmingHousehold {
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
    foodSecurityLevel: {
      displayName: 'FoodSecurityLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    householdId: {
      displayName: 'HouseholdId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    householdName: {
      displayName: 'HouseholdName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    populationSize: {
      displayName: 'PopulationSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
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
  };

  /**
   * Register a new subsistence farming household with initial population and region data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foodSecurityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly householdId: ActionParam.PrimitiveType<'string'>;

    readonly householdName: ActionParam.PrimitiveType<'string'>;

    readonly populationSize: ActionParam.PrimitiveType<'integer'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new subsistence farming household with initial population and region data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFarmingHousehold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFarmingHousehold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new subsistence farming household with initial population and region data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [foodSecurityLevel]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} householdId
 * @param {ActionParam.PrimitiveType<"string">} householdName
 * @param {ActionParam.PrimitiveType<"integer">} populationSize
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFarmingHousehold extends ActionDefinition<registerFarmingHousehold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFarmingHousehold';
    description: 'Register a new subsistence farming household with initial population and region data.';
    displayName: 'Register Farming Household';
    modifiedEntities: {
      FarmingHousehold: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFarmingHousehold.ParamsDefinition;
    rid: 'ri.action.register-farming-household';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-farming-household';

    signatures: registerFarmingHousehold.Signatures;
  };
  apiName: 'registerFarmingHousehold';
  type: 'action';
  unsanitizedApiName: 'register-farming-household';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFarmingHousehold: registerFarmingHousehold = {
  apiName: 'registerFarmingHousehold',
  type: 'action',
  unsanitizedApiName: 'register-farming-household',
  osdkMetadata: $osdkMetadata,
};
