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

export namespace HouseholdLaborLog {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hoursWorked'
    | 'householdId'
    | 'isRecurring'
    | 'laborLogId'
    | 'logTimestamp'
    | 'taskDescription'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerId';

  export interface Links {
    readonly maintainingHousehold: $SingleLinkAccessor<FarmingHousehold>;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoursWorked'
     */
    readonly hoursWorked: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HouseholdId'
     */
    readonly householdId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRecurring'
     */
    readonly isRecurring: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LaborLogId'
     */
    readonly laborLogId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LogTimestamp'
     */
    readonly logTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskDescription'
     */
    readonly taskDescription: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WorkerId'
     */
    readonly workerId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HouseholdLaborLog, HouseholdLaborLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HouseholdLaborLog.Props = keyof HouseholdLaborLog.Props,
  > = $Osdk.Instance<HouseholdLaborLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HouseholdLaborLog.Props = keyof HouseholdLaborLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HouseholdLaborLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HouseholdLaborLog';
  primaryKeyApiName: 'laborLogId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HouseholdLaborLog.ObjectSet;
    props: HouseholdLaborLog.Props;
    linksType: HouseholdLaborLog.Links;
    strictProps: HouseholdLaborLog.StrictProps;
    requiredProps: 'laborLogId';
    apiName: 'HouseholdLaborLog';
    description: 'A log entry recording labor allocation and activity within a farming household.';
    displayName: 'Household Labor Log';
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
      maintainingHousehold: $ObjectMetadata.Link<FarmingHousehold, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'laborLogId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoursWorked'
       */
      hoursWorked: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HouseholdId'
       */
      householdId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRecurring'
       */
      isRecurring: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LaborLogId'
       */
      laborLogId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogTimestamp'
       */
      logTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskDescription'
       */
      taskDescription: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WorkerId'
       */
      workerId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HouseholdLaborLog';
    status: 'ACTIVE';
    titleProperty: 'laborLogId';
    type: 'object';
    visibility: undefined;
  };
}

export const HouseholdLaborLog = {
  type: 'object',
  apiName: 'HouseholdLaborLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'laborLogId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HouseholdLaborLog',
  },
} satisfies HouseholdLaborLog & { internalDoNotUseMetadata: { rid: string } } as HouseholdLaborLog;
