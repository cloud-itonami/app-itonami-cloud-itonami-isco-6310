import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCropPlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lastHarvestDate: {
      displayName: 'LastHarvestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plotName: {
      displayName: 'PlotName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plotRecordId: {
      displayName: 'PlotRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    primaryCropType: {
      displayName: 'PrimaryCropType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soilQualityScore: {
      displayName: 'SoilQualityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Create or update a crop plot record associated with a farming household.
   */
  export interface Params {
    readonly areaHectares: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly householdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastHarvestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plotName: ActionParam.PrimitiveType<'string'>;

    readonly plotRecordId: ActionParam.PrimitiveType<'string'>;

    readonly primaryCropType: ActionParam.PrimitiveType<'string'>;

    readonly soilQualityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a crop plot record associated with a farming household.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCropPlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCropPlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a crop plot record associated with a farming household.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [householdId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHarvestDate]
 * @param {ActionParam.PrimitiveType<"string">} plotName
 * @param {ActionParam.PrimitiveType<"string">} plotRecordId
 * @param {ActionParam.PrimitiveType<"string">} primaryCropType
 * @param {ActionParam.PrimitiveType<"double">} [soilQualityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCropPlot extends ActionDefinition<recordCropPlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCropPlot';
    description: 'Create or update a crop plot record associated with a farming household.';
    displayName: 'Record Crop Plot';
    modifiedEntities: {
      CropPlotRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCropPlot.ParamsDefinition;
    rid: 'ri.action.record-crop-plot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-crop-plot';

    signatures: recordCropPlot.Signatures;
  };
  apiName: 'recordCropPlot';
  type: 'action';
  unsanitizedApiName: 'record-crop-plot';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCropPlot: recordCropPlot = {
  apiName: 'recordCropPlot',
  type: 'action',
  unsanitizedApiName: 'record-crop-plot',
  osdkMetadata: $osdkMetadata,
};
