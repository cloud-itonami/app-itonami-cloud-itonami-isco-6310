import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateSupplyEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coordinationDate: {
      displayName: 'CoordinationDate';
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
    decisionRecordId: {
      displayName: 'DecisionRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    householdId: {
      displayName: 'HouseholdId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceDescription: {
      displayName: 'SourceDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplyEntryId: {
      displayName: 'SupplyEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplyType: {
      displayName: 'SupplyType';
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
  };

  /**
   * Create a new supply coordination entry for procurement or distribution tracking.
   */
  export interface Params {
    readonly coordinationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly householdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantity: ActionParam.PrimitiveType<'double'>;

    readonly sourceDescription: ActionParam.PrimitiveType<'string'>;

    readonly supplyEntryId: ActionParam.PrimitiveType<'string'>;

    readonly supplyType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new supply coordination entry for procurement or distribution tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateSupplyEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateSupplyEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new supply coordination entry for procurement or distribution tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [coordinationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionRecordId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [householdId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} quantity
 * @param {ActionParam.PrimitiveType<"string">} sourceDescription
 * @param {ActionParam.PrimitiveType<"string">} supplyEntryId
 * @param {ActionParam.PrimitiveType<"string">} supplyType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateSupplyEntry extends ActionDefinition<coordinateSupplyEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateSupplyEntry';
    description: 'Create a new supply coordination entry for procurement or distribution tracking.';
    displayName: 'Coordinate Supply Entry';
    modifiedEntities: {
      SupplyCoordinationEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateSupplyEntry.ParamsDefinition;
    rid: 'ri.action.coordinate-supply-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-supply-entry';

    signatures: coordinateSupplyEntry.Signatures;
  };
  apiName: 'coordinateSupplyEntry';
  type: 'action';
  unsanitizedApiName: 'coordinate-supply-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateSupplyEntry: coordinateSupplyEntry = {
  apiName: 'coordinateSupplyEntry',
  type: 'action',
  unsanitizedApiName: 'coordinate-supply-entry',
  osdkMetadata: $osdkMetadata,
};
