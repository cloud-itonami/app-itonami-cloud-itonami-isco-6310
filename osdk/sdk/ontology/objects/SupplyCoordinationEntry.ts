import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FarmingHousehold } from './FarmingHousehold.js';
import type { GovernorDecisionRecord } from './GovernorDecisionRecord.js';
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

export namespace SupplyCoordinationEntry {
  export type PropertyKeys =
    | 'coordinationDate'
    | 'createdAt'
    | 'decisionRecordId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'householdId'
    | 'isApproved'
    | 'quantity'
    | 'sourceDescription'
    | 'supplyEntryId'
    | 'supplyType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coordinatingHousehold: $SingleLinkAccessor<FarmingHousehold>;
    readonly reviewingGovernor: $SingleLinkAccessor<GovernorDecisionRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoordinationDate'
     */
    readonly coordinationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionRecordId'
     */
    readonly decisionRecordId: $PropType['string'] | undefined;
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
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceDescription'
     */
    readonly sourceDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyEntryId'
     */
    readonly supplyEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SupplyType'
     */
    readonly supplyType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SupplyCoordinationEntry, SupplyCoordinationEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyCoordinationEntry.Props = keyof SupplyCoordinationEntry.Props,
  > = $Osdk.Instance<SupplyCoordinationEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyCoordinationEntry.Props = keyof SupplyCoordinationEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplyCoordinationEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplyCoordinationEntry';
  primaryKeyApiName: 'supplyEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplyCoordinationEntry.ObjectSet;
    props: SupplyCoordinationEntry.Props;
    linksType: SupplyCoordinationEntry.Links;
    strictProps: SupplyCoordinationEntry.StrictProps;
    requiredProps: 'supplyEntryId';
    apiName: 'SupplyCoordinationEntry';
    description: 'A record of supply procurement, distribution, or coordination activities for a farming household.';
    displayName: 'Supply Coordination Entry';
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
      coordinatingHousehold: $ObjectMetadata.Link<FarmingHousehold, false>;
      reviewingGovernor: $ObjectMetadata.Link<GovernorDecisionRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'supplyEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoordinationDate'
       */
      coordinationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionRecordId'
       */
      decisionRecordId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceDescription'
       */
      sourceDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyEntryId'
       */
      supplyEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyType'
       */
      supplyType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SupplyCoordinationEntry';
    status: 'ACTIVE';
    titleProperty: 'supplyEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplyCoordinationEntry = {
  type: 'object',
  apiName: 'SupplyCoordinationEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'supplyEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplyCoordinationEntry',
  },
} satisfies SupplyCoordinationEntry & { internalDoNotUseMetadata: { rid: string } } as SupplyCoordinationEntry;
