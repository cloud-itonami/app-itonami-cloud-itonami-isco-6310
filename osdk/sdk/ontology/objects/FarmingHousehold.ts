import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CropPlotRecord } from './CropPlotRecord.js';
import type { HouseholdLaborLog } from './HouseholdLaborLog.js';
import type { SupplyCoordinationEntry } from './SupplyCoordinationEntry.js';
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

export namespace FarmingHousehold {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'foodSecurityLevel'
    | 'governanceStatus'
    | 'householdId'
    | 'householdName'
    | 'populationSize'
    | 'regionCode'
    | 'registrationTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly laborLogs: HouseholdLaborLog.ObjectSet;
    readonly ownedPlots: CropPlotRecord.ObjectSet;
    readonly supplyEntries: SupplyCoordinationEntry.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'FoodSecurityLevel'
     */
    readonly foodSecurityLevel: $PropType['string'] | undefined;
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
    readonly householdId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HouseholdName'
     */
    readonly householdName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PopulationSize'
     */
    readonly populationSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationTimestamp'
     */
    readonly registrationTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FarmingHousehold, FarmingHousehold.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FarmingHousehold.Props = keyof FarmingHousehold.Props,
  > = $Osdk.Instance<FarmingHousehold, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FarmingHousehold.Props = keyof FarmingHousehold.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FarmingHousehold extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FarmingHousehold';
  primaryKeyApiName: 'householdId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FarmingHousehold.ObjectSet;
    props: FarmingHousehold.Props;
    linksType: FarmingHousehold.Links;
    strictProps: FarmingHousehold.StrictProps;
    requiredProps: 'householdId';
    apiName: 'FarmingHousehold';
    description: 'A subsistence-farming household unit that owns and operates crop plots, labor records, and supply coordination under the governor-gated actor.';
    displayName: 'Farming Household';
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
      laborLogs: $ObjectMetadata.Link<HouseholdLaborLog, true>;
      ownedPlots: $ObjectMetadata.Link<CropPlotRecord, true>;
      supplyEntries: $ObjectMetadata.Link<SupplyCoordinationEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'householdId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FoodSecurityLevel'
       */
      foodSecurityLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
      householdId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HouseholdName'
       */
      householdName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PopulationSize'
       */
      populationSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationTimestamp'
       */
      registrationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.FarmingHousehold';
    status: 'ACTIVE';
    titleProperty: 'householdId';
    type: 'object';
    visibility: undefined;
  };
}

export const FarmingHousehold = {
  type: 'object',
  apiName: 'FarmingHousehold',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'householdId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FarmingHousehold',
  },
} satisfies FarmingHousehold & { internalDoNotUseMetadata: { rid: string } } as FarmingHousehold;
