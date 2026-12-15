import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendAuditLedger {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditEntryId: {
      displayName: 'AuditEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryTimestamp: {
      displayName: 'EntryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    eventType: {
      displayName: 'EventType';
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
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadHash: {
      displayName: 'PayloadHash';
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
   * Append an immutable audit entry to the ledger for state transition tracking.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly auditEntryId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append an immutable audit entry to the ledger for state transition tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendAuditLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendAuditLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append an immutable audit entry to the ledger for state transition tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} auditEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionRecordId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [entryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} payloadHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendAuditLedger extends ActionDefinition<appendAuditLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendAuditLedger';
    description: 'Append an immutable audit entry to the ledger for state transition tracking.';
    displayName: 'Append Audit Ledger';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendAuditLedger.ParamsDefinition;
    rid: 'ri.action.append-audit-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-audit-ledger';

    signatures: appendAuditLedger.Signatures;
  };
  apiName: 'appendAuditLedger';
  type: 'action';
  unsanitizedApiName: 'append-audit-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendAuditLedger: appendAuditLedger = {
  apiName: 'appendAuditLedger',
  type: 'action',
  unsanitizedApiName: 'append-audit-ledger',
  osdkMetadata: $osdkMetadata,
};
