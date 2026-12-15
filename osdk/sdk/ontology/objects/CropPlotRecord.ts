import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FarmingHousehold } from './FarmingHousehold.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CropPlotRecord {
  export type PropertyKeys =
    | 'areaHectares'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'householdId'
    | 'lastHarvestDate'
    | 'plotName'
    | 'plotRecordId'
    | 'primaryCropType'
    | 'soilQualityScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly owningHousehold: $SingleLinkAccessor<FarmingHousehold>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AreaHectares'
     */
    readonly areaHectares: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HouseholdId'
     */
    readonly householdId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHarvestDate'
     */
    readonly lastHarvestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlotName'
     */
    readonly plotName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlotRecordId'
     */
    readonly plotRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PrimaryCropType'
     */
    readonly primaryCropType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoilQualityScore'
     */
    readonly soilQualityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CropPlotRecord, CropPlotRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropPlotRecord.Props = keyof CropPlotRecord.Props,
  > = $Osdk.Instance<CropPlotRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropPlotRecord.Props = keyof CropPlotRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CropPlotRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CropPlotRecord';
  primaryKeyApiName: 'plotRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CropPlotRecord.ObjectSet;
    props: CropPlotRecord.Props;
    linksType: CropPlotRecord.Links;
    strictProps: CropPlotRecord.StrictProps;
    requiredProps: 'plotRecordId';
    apiName: 'CropPlotRecord';
    description: 'A record of a specific crop plot managed by a farming household, including planting, harvest, and soil data.';
    displayName: 'Crop Plot Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      owningHousehold: $ObjectMetadata.Link<FarmingHousehold, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'plotRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AreaHectares'
       */
      areaHectares: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HouseholdId'
       */
      householdId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHarvestDate'
       */
      lastHarvestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlotName'
       */
      plotName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlotRecordId'
       */
      plotRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrimaryCropType'
       */
      primaryCropType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoilQualityScore'
       */
      soilQualityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CropPlotRecord';
    status: 'ACTIVE';
    titleProperty: 'plotRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const CropPlotRecord = {
  type: 'object',
  apiName: 'CropPlotRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'plotRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CropPlotRecord',
  },
} satisfies CropPlotRecord & { internalDoNotUseMetadata: { rid: string } } as CropPlotRecord;
