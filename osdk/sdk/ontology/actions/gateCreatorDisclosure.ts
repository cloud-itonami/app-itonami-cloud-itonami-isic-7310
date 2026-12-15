import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gateCreatorDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureText: {
      displayName: 'DisclosureText';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    verificationNotes: {
      displayName: 'VerificationNotes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Verifies that a creator tie-up includes required sponsorship disclosure and marks it as verified.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureText: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationNotes: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that a creator tie-up includes required sponsorship disclosure and marks it as verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gateCreatorDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gateCreatorDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies that a creator tie-up includes required sponsorship disclosure and marks it as verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosureText
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationNotes
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface gateCreatorDisclosure extends ActionDefinition<gateCreatorDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gateCreatorDisclosure';
    description: 'Verifies that a creator tie-up includes required sponsorship disclosure and marks it as verified.';
    displayName: 'Gate Creator Disclosure';
    modifiedEntities: {
      SponsorshipDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: gateCreatorDisclosure.ParamsDefinition;
    rid: 'ri.action.gate-creator-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gate-creator-disclosure';

    signatures: gateCreatorDisclosure.Signatures;
  };
  apiName: 'gateCreatorDisclosure';
  type: 'action';
  unsanitizedApiName: 'gate-creator-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const gateCreatorDisclosure: gateCreatorDisclosure = {
  apiName: 'gateCreatorDisclosure',
  type: 'action',
  unsanitizedApiName: 'gate-creator-disclosure',
  osdkMetadata: $osdkMetadata,
};
